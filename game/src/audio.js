let context, muted = false;
export const isMuted = () => muted;
export function unlock() {
  try { context ||= new (window.AudioContext || window.webkitAudioContext)(); if (context.state === 'suspended') context.resume(); } catch { /* Play remains available without audio support. */ }
}
export function toggleMute() { muted = !muted; return muted; }
function tone(freq, time, length, shape = 'sine', volume = 0.07) {
  if (!context || muted) return;
  const osc = context.createOscillator(), gain = context.createGain();
  osc.type = shape; osc.frequency.setValueAtTime(freq, time); osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.65), time + length);
  gain.gain.setValueAtTime(0.001, time); gain.gain.exponentialRampToValueAtTime(volume, time + 0.015); gain.gain.exponentialRampToValueAtTime(0.001, time + length);
  osc.connect(gain); gain.connect(context.destination); osc.start(time); osc.stop(time + length + 0.02);
}
export function sound(kind) {
  if (!context || muted) return;
  const t = context.currentTime;
  const notes = { play: [330, 495], damage: [110, 65], shield: [270, 405], heal: [440, 554, 660], tide: [196, 294, 392, 588], draw: [700], win: [392, 494, 587, 784, 988], lose: [330, 294, 247, 165] }[kind] || [330];
  notes.forEach((f, i) => tone(f, t + i * 0.09, kind === 'damage' ? 0.17 : 0.24, kind === 'damage' ? 'triangle' : 'sine', kind === 'draw' ? 0.025 : 0.065));
}
