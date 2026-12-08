// A room that hums, as a recorder for the conformance suite: raw 48 kHz s16le mono PCM on standard
// output, in real time. Its microphone checks need sound once the device listens (W5).
const RATE = 48_000;
const FRAME = RATE / 50; // 20 ms
let phase = 0;
const started = performance.now();
let sent = 0;
function hum() {
  const frame = Buffer.alloc(FRAME * 2);
  for (let i = 0; i < FRAME; i++, phase++)
    frame.writeInt16LE(Math.round(3000 * Math.sin((2 * Math.PI * 220 * phase) / RATE)), i * 2);
  process.stdout.write(frame);
  sent += 1;
  setTimeout(hum, Math.max(0, started + sent * 20 - performance.now()));
}
process.stdout.on("error", () => process.exit(0));
hum();
