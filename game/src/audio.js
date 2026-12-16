// Small WebAudio chimes, synthesized so the game needs no sound files.

let context = null;
let enabled = true;

function ensureContext() {
  if (!context) context = new (window.AudioContext || window.webkitAudioContext)();
  if (context.state === "suspended") context.resume();
  return context;
}
function tone(frequency, start, duration, type = "sine", volume = 0.16) {
  if (!enabled) return;
  const ctx = ensureContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type; osc.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, ctx.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime + start);
  osc.stop(ctx.currentTime + start + duration);
}

export function playFound(combo) {
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.16); tone(base * 1.335, 0.07, 0.22);
}
export function playWrong() { tone(150, 0, 0.22, "triangle", 0.2); }
export function playHint() { tone(880, 0, 0.14); tone(1174, 0.1, 0.2); }
export function playWin() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.32)); }
export function playLose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.34, "triangle")); }
export function setSoundEnabled(value) { enabled = value; }
export function isSoundEnabled() { return enabled; }
