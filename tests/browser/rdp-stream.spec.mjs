import { expect, test } from "@playwright/test";

// A 128×96 solid-red baseline IDR with in-band SPS and PPS, encoded with x264.
const redFrame = Buffer.from(
  "AAAAAWdCwArZAg2wEQAAAwABAAADADKPEiZIAAAAAWjLg8sgAAABZYiEBLxGKAAKi8cAASjY4AAvrScnJycnJyddddddddddddddddddddddddddddddddddddddddeA",
  "base64",
);

test("FreeRDP renders Annex B, schedules stereo audio and restores input after reconnect", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("remotelink-session", JSON.stringify({
      target: "test", accessToken: "test-token", width: 640, height: 480, sound: true,
    }));
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      window.lastAudioBuffer = {
        channels: this.buffer.numberOfChannels,
        rate: this.buffer.sampleRate,
        left: this.buffer.getChannelData(0)[0],
        right: this.buffer.getChannelData(1)[0],
      };
      return start.apply(this, args);
    };
  });
  await page.goto("/settings.html");
  const supported = await page.evaluate(async () =>
    Boolean(window.VideoDecoder && (await VideoDecoder.isConfigSupported({ codec: "avc1.42c00a" })).supported)
  );
  test.skip(!supported, "Browser lacks H.264 WebCodecs decoding");

  const video = Buffer.alloc(10 + redFrame.length);
  video[0] = 1;
  video[1] = 1;
  video.writeBigUInt64BE(1000n, 2);
  redFrame.copy(video, 10);
  const audio = Buffer.alloc(6 + 480 * 4);
  audio[0] = 2;
  audio[1] = 2;
  audio.writeUInt32BE(48000, 2);
  for (let offset = 6; offset < audio.length; offset += 4) {
    audio.writeInt16LE(16384, offset);
    audio.writeInt16LE(-8192, offset + 2);
  }

  const connections = [];
  const inputs = [];
  const keyRequests = [];
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.routeWebSocket("**/ws", socket => {
    connections.push(socket);
    socket.onMessage(raw => {
      const message = JSON.parse(raw);
      if (message.type === "authenticate") {
        expect(message.token).toBe("test-token");
        socket.send(JSON.stringify({ type: "authenticated", targets: [{ id: "test", name: "Test RDP" }] }));
      } else if (message.type === "start") {
        expect(message.sound).toBe(true);
        socket.send(JSON.stringify({ type: "started" }));
        // A late subscriber must request an IDR before submitting delta frames.
        const delta = Buffer.from(video);
        delta[1] = 0;
        socket.send(delta);
      } else if (message.type === "key-frame") {
        keyRequests.push(socket);
        socket.send(video);
      } else if (message.type === "input") {
        inputs.push(message.event);
      }
    });
  });
  await page.goto("/index.html");
  const desktop = page.locator("#desktop");
  const redPixel = () => desktop.evaluate(canvas =>
    Array.from(canvas.getContext("2d").getImageData(4, 4, 1, 1).data)
  );
  await expect.poll(async () => (await redPixel())[0]).toBeGreaterThan(240);
  expect((await redPixel())[1]).toBeLessThan(50);
  await expect(page.locator("#session-loading")).toBeHidden();
  await expect(desktop).toHaveJSProperty("width", 128);
  await expect(desktop).toHaveJSProperty("height", 96);
  await desktop.click();
  await desktop.press("a");
  await expect.poll(() => inputs.some(e => e.type === "key" && e.code === "KeyA" && !e.down)).toBe(true);
  expect(inputs.some(e => e.type === "pointer-button" && e.down && Math.abs(e.x - 0.5) < 0.03)).toBe(true);
  await expect.poll(async () => {
    connections[0].send(audio);
    return page.evaluate(() => window.lastAudioBuffer);
  }).toEqual({ channels: 2, rate: 48000, left: 0.5, right: -0.25 });
  connections[0].close({ code: 1001, reason: "Reconnect" });
  await expect.poll(() => connections.length).toBe(2);
  await expect(page.locator("#session-loading")).toBeHidden();
  await desktop.press("b");
  await expect.poll(() => inputs.some(e => e.type === "key" && e.code === "KeyB" && e.down)).toBe(true);
  expect(keyRequests).toEqual(connections);
  expect(errors).toEqual([]);
});


test("missing WebCodecs reports a playback error before starting RDP", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("remotelink-language", "en");
    sessionStorage.setItem("remotelink-session", JSON.stringify({ target: "test", accessToken: "token" }));
    Object.defineProperty(window, "VideoDecoder", { configurable: true, value: undefined });
  });
  const messages = [];
  await page.routeWebSocket("**/ws", socket => {
    socket.onMessage(raw => {
      messages.push(JSON.parse(raw).type);
      socket.send(JSON.stringify({ type: "authenticated", targets: [{ id: "test", name: "Test RDP" }] }));
    });
  });
  await page.goto("/index.html");
  await expect(page.locator("#session-loading-text")).toContainText("H.264 decoding is unavailable");
  await expect(page.locator("#logout")).toBeEnabled();
  expect(messages).toEqual(["authenticate"]);
});
