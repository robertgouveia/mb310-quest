// Tiny Web Audio cues (no asset files). Respects the mute setting.
import { useStore } from '../store';

let ctx: AudioContext | null = null;
function tone(freqs: number[], dur = 0.09, type: OscillatorType = 'sine', gap = 0.07) {
  if (!useStore.getState().sound) return;
  try {
    ctx ??= new AudioContext();
    freqs.forEach((f, i) => {
      const o = ctx!.createOscillator(), g = ctx!.createGain();
      const t = ctx!.currentTime + i * gap;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(ctx!.destination); o.start(t); o.stop(t + dur + 0.02);
    });
  } catch { /* audio not available */ }
}
export const sfx = {
  correct: () => tone([660, 880]),
  wrong: () => tone([220, 180], 0.14, 'triangle'),
  pass: () => tone([523, 659, 784, 1047], 0.12),
  fail: () => tone([392, 330, 262], 0.16, 'triangle', 0.12),
  badge: () => tone([784, 988, 1175, 1568], 0.1, 'square', 0.06),
  click: () => tone([1200], 0.03),
};
