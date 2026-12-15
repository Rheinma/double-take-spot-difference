// Synthesized sound effects — no audio files, everything is WebAudio.
let ctx = null;
let muted = false;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', vol = 0.16, slide = 0) {
  const a = ac(); if (!a || muted) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, a.currentTime + t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), a.currentTime + t0 + dur);
  g.gain.setValueAtTime(0, a.currentTime + t0);
  g.gain.linearRampToValueAtTime(vol, a.currentTime + t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.05);
}
export const sfx = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  found(combo = 0) {
    const base = 660 + Math.min(combo, 6) * 60;
    tone(base, 0, 0.22, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
    tone(base * 2, 0.14, 0.36, 'triangle', 0.1);
  },
  wrong() { tone(190, 0, 0.22, 'square', 0.07, -70); tone(140, 0.05, 0.26, 'square', 0.06, -50); },
  hint() { tone(990, 0, 0.16, 'sine', 0.12); tone(1320, 0.1, 0.24, 'sine', 0.12); },
  click() { tone(520, 0, 0.07, 'triangle', 0.08); },
  win() {
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.15));
    tone(1319, 0.8, 0.6, 'sine', 0.14);
  },
  lose() { [392, 349, 311, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.12)); },
};
