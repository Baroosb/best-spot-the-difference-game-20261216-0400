// audio.js — tiny synthesized sound effects (WebAudio, no files).

let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.16) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

// Bright two-note chime, rising with the player's streak.
export function playFound(streak) {
  const base = 660 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.22, "sine", 0.18);
  tone(base * 1.5, 0.09, 0.3, "sine", 0.16);
  tone(base * 2, 0.18, 0.34, "triangle", 0.1);
}

// Low soft thud for a wrong click.
export function playWrong() {
  tone(150, 0, 0.2, "triangle", 0.16);
  tone(110, 0.05, 0.24, "sine", 0.14);
}

// Gentle sparkle arpeggio for a hint.
export function playHint() {
  [880, 1174, 1568].forEach((f, i) => tone(f, i * 0.08, 0.26, "sine", 0.1));
}

// Little fanfare when a scene is cleared.
export function playComplete() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.42, "triangle", 0.15));
}

// Descending tones when the clock runs out.
export function playTimeUp() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.36, "triangle", 0.14));
}
