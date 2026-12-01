// FreeRDP media messages are binary. JSON controls share the same authenticated socket.
class RdpMediaPlayer {
  constructor(canvas, { onFrame, onAudio, onError, requestKeyFrame, sound }) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d", { alpha: false });
    this.onFrame = onFrame;
    this.onAudio = onAudio;
    this.onError = onError;
    this.requestKeyFrame = requestKeyFrame;
    this.sound = sound;
    this.decoder = null;
    this.codec = "";
    this.waitingForKey = true;
    this.decodeErrors = 0;
    this.lastKeyRequest = -Infinity;
    this.audio = null;
    this.gain = null;
    this.volume = 1;
    this.nextAudioTime = 0;
    this.frames = 0;
    this.drops = 0;
    this.videoBytes = 0;
    this.audioBytes = 0;
    this.messages = 0;
    this.closed = false;
  }

  receive(buffer) {
    if (this.closed || buffer.byteLength === 0) return;
    const header = new DataView(buffer);
    if (header.getUint8(0) === 1 && buffer.byteLength > 10) {
      this.messages++;
      this.videoBytes += buffer.byteLength - 10;
      this.decodeVideo(new Uint8Array(buffer, 10), header.getUint8(1) === 1,
        Number(header.getBigUint64(2)));
    } else if (header.getUint8(0) === 2 && buffer.byteLength > 6 && this.sound) {
      this.messages++;
      this.playAudio(header);
    }
  }

  // The three bytes following the SPS NAL header identify profile, constraints and level.
  static codecFromSps(bytes) {
    for (let i = 2; i + 4 < bytes.length; i++) {
      if (bytes[i - 2] === 0 && bytes[i - 1] === 0 && bytes[i] === 1 &&
          (bytes[i + 1] & 31) === 7) {
        return "avc1." + Array.from(bytes.subarray(i + 2, i + 5),
          value => value.toString(16).padStart(2, "0")).join("");
      }
    }
    return "";
  }

  recoverVideo() {
    if (this.decoder && this.decoder.state !== "closed") this.decoder.close();
    this.decoder = null;
    this.waitingForKey = true;
    if (performance.now() - this.lastKeyRequest >= 500) {
      this.lastKeyRequest = performance.now();
      this.requestKeyFrame();
    }
  }

  decodeVideo(bytes, key, timestamp) {
    if (this.decoder?.decodeQueueSize > 6) {
      this.drops += this.decoder.decodeQueueSize;
      this.recoverVideo();
    }
    if (!key && this.waitingForKey) {
      this.drops++;
      this.recoverVideo();
      return;
    }
    try {
      if (key) {
        const codec = RdpMediaPlayer.codecFromSps(bytes);
        if (!codec) {
          this.drops++;
          this.recoverVideo();
          return;
        }
        if (!this.decoder || this.codec !== codec) this.configureDecoder(codec);
      }
      this.decoder.decode(new EncodedVideoChunk({ type: key ? "key" : "delta", timestamp, data: bytes }));
      this.waitingForKey = false;
    } catch (error) {
      this.decoderError(error);
    }
  }

  configureDecoder(codec) {
    if (this.decoder && this.decoder.state !== "closed") this.decoder.close();
    const decoder = new VideoDecoder({
      output: frame => {
        try {
          if (this.decoder !== decoder || this.closed) return;
          if (this.canvas.width !== frame.displayWidth || this.canvas.height !== frame.displayHeight) {
            this.canvas.width = frame.displayWidth;
            this.canvas.height = frame.displayHeight;
          }
          this.context.drawImage(frame, 0, 0);
          this.frames++;
          this.decodeErrors = 0;
          this.onFrame();
        } finally {
          frame.close();
        }
      },
      error: error => {
        if (!this.closed && this.decoder === decoder) this.decoderError(error);
      },
    });
    this.decoder = decoder;
    this.codec = codec;
    decoder.configure({ codec, optimizeForLatency: true });
  }

  decoderError(error) {
    this.drops++;
    if (error.name === "NotSupportedError" || ++this.decodeErrors > 2) {
      this.onError(error);
      return;
    }
    this.recoverVideo();
  }

  ensureAudio() {
    if (!this.sound || this.closed) return;
    if (!this.audio) {
      this.audio = new AudioContext({ latencyHint: "interactive" });
      this.gain = this.audio.createGain();
      this.gain.gain.value = this.volume;
      this.gain.connect(this.audio.destination);
    }
    return this.audio;
  }

  resumeAudio() {
    const audio = this.ensureAudio();
    if (audio && audio.state !== "running") audio.resume().catch(() => {});
  }

  setVolume(volume) {
    this.volume = volume;
    if (this.gain) this.gain.gain.value = volume;
  }

  playAudio(packet) {
    const channels = packet.getUint8(1);
    const sampleRate = packet.getUint32(2);
    const length = packet.byteLength - 6;
    if (!channels || channels > 2 || sampleRate < 8000 || sampleRate > 48000 ||
        length % (channels * 2) !== 0) return;
    const samples = length / (channels * 2);
    const first = !this.audioBytes;
    this.audioBytes += length;
    const audio = this.ensureAudio();
    if (first) this.onAudio();
    if (audio.state !== "running" || this.nextAudioTime > audio.currentTime + 0.24) return;
    const buffer = audio.createBuffer(channels, samples, sampleRate);
    for (let channel = 0; channel < channels; channel++) {
      const output = buffer.getChannelData(channel);
      for (let i = 0; i < samples; i++) {
        output[i] = packet.getInt16(6 + (i * channels + channel) * 2, true) / 32768;
      }
    }
    const source = audio.createBufferSource();
    source.buffer = buffer;
    source.connect(this.gain);
    this.nextAudioTime = Math.max(this.nextAudioTime, audio.currentTime + 0.01);
    source.start(this.nextAudioTime);
    this.nextAudioTime += buffer.duration;
  }

  close() {
    this.closed = true;
    if (this.decoder && this.decoder.state !== "closed") this.decoder.close();
    if (this.audio && this.audio.state !== "closed") this.audio.close().catch(() => {});
  }
}
