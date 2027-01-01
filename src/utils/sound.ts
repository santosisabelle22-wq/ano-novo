// Sons simples gerados com Web Audio API (sem arquivos externos).
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function tone(freq: number, duration: number, type: OscillatorType = 'sine', volume = 0.12, slideTo?: number) {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
  }
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration + 0.02);
}

export function playCorrect(enabled: boolean) {
  if (!enabled) return;
  tone(523.25, 0.12, 'sine', 0.12);
  setTimeout(() => tone(783.99, 0.18, 'sine', 0.12), 90);
}

export function playWrong(enabled: boolean) {
  if (!enabled) return;
  tone(220, 0.18, 'triangle', 0.08, 140);
}

export function playWin(enabled: boolean) {
  if (!enabled) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    setTimeout(() => tone(f, 0.22, 'sine', 0.11), i * 120);
  });
}

export function playClick(enabled: boolean) {
  if (!enabled) return;
  tone(440, 0.06, 'square', 0.04);
}
