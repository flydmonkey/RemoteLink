# Architecture

## LAN MVP

```text
Browser
  |-- HTTPS UI/API (TCP 18080)
  `-- WSS /ws on the same port
         |  H.264 Annex B video -> WebCodecs
         |  PCM audio -> Web Audio
         |  Session control, cursor, and input -> JSON
         v
      remotelink -> loopback WebSocket server -> per-user FreeRDP session
```

The browser sends its token and selects an authorized target on the same
WebSocket that carries media and input. A reverse proxy must forward WebSocket
upgrades on `/ws`. All browser traffic uses the gateway HTTPS port.

After `authenticate` and a successful `start`, the gateway sends a JSON
`started` message. Each following binary WebSocket message carries one video
access unit or one audio buffer. All multi-byte header fields use network byte
order.

| First byte | Remaining header | Payload |
| --- | --- | --- |
| `1` (video) | One byte for the key-frame flag, then an unsigned 64-bit timestamp in microseconds | One H.264 Annex B access unit. IDRs include the SPS and PPS needed to start decoding. |
| `2` (audio) | One byte for channel count, then an unsigned 32-bit sample rate in Hz | Interleaved signed 16-bit little-endian PCM samples. |

The browser sends keyboard, pointer and other RDP input as JSON text messages
with `type: "input"` and the original input object in `event`. After a decoder
reset it can request an IDR with `{"type":"key-frame"}`. When a slow socket
forces the gateway to drop an encoded frame, it resumes video at an IDR.

## Latency policy

Interactive control values freshness over completeness. Each session has a
small bounded frame queue. If capture outpaces encoding or network delivery,
the oldest unencoded frame is discarded. The service must never allow a video
backlog to grow without bound.

Capture uses an absolute 33.33 ms deadline rather than repeatedly scheduling
33 ms from the current time. This avoids wait-loop quantization and cumulative
drift. OpenH264 frame skipping is disabled so a healthy LAN session can sustain
the configured 30 FPS instead of silently reducing temporal smoothness. Each
encoder uses up to four fixed slices/worker threads so 1280x720 dynamic desktop
content does not bottleneck on one software-encoding thread.

Frames are complete snapshots. The browser receives encoded video frames,
instead of independently decoded PNG/JPEG rectangles, so a frame can be
presented atomically and the tearing mode seen with incremental drawing is
avoided.

## Isolation

Each authenticated WebSocket peer owns at most one RDP/capture/encoder/input
session. A `stop` message destroys only that session while keeping the
authenticated WebSocket connection available for another target selection.
Closing the WebSocket releases the matching session.

The session manager reserves a case-insensitive `(host, username)` identity
before starting any worker threads. A second peer requesting the same identity
is rejected before RDP connection setup, while different hosts or Windows
usernames remain independent. Releasing or failing session construction also
releases the reservation.

FreeRDP emits `connecting`, `connected`, `retrying`, and `stopped` state updates
through the owning peer's WebSocket. These updates contain no target
credentials or server diagnostics; they let the browser distinguish an RDP
failure from a WebSocket or decoder failure.

The product is one deployable service, but this does not require every RDP
session to share one media or input path. A later hardening milestone may run
FreeRDP sessions in supervised child processes while preserving the same
single executable and external API.

## Security boundaries

- The browser cannot select arbitrary RDP addresses.
- RDP targets come from an administrator-controlled allow-list.
- Credentials never reach browser JavaScript and must not be logged.
- Only HTTPS is exposed; RDP and internal control channels remain private.
- The gateway access token is validated before the target list is disclosed or
  streaming begins.
