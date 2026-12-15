// THE MEMORY ATLAS — small synthesized sounds, no audio files.
// Every cue is also shown visually, so the game reads fully while muted.

export class AtlasAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  tone(freq, dur = 0.18, type = 'sine', gain = 0.12, delay = 0, slideTo = null) {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  found(chain = 1) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const note = scale[Math.min(scale.length - 1, chain - 1)];
    this.tone(note, 0.32, 'sine', 0.14);
    this.tone(note * 2, 0.22, 'sine', 0.05, 0.02);
    this.tone(note * 1.5, 0.3, 'triangle', 0.07, 0.07);
  }

  miss() {
    this.tone(196, 0.22, 'triangle', 0.09, 0, 147);
  }

  hint() {
    this.tone(880, 0.5, 'sine', 0.06, 0, 1318.5);
    this.tone(659.25, 0.5, 'sine', 0.045, 0.08, 987.77);
  }

  tick() {
    this.tone(1174.66, 0.07, 'sine', 0.045);
  }

  page() {
    this.tone(392, 0.16, 'triangle', 0.06, 0, 523.25);
  }

  clear() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.42, 'sine', 0.12, i * 0.11));
    this.tone(1318.5, 0.7, 'sine', 0.08, 0.46);
  }

  fanfare() {
    [392, 523.25, 659.25, 783.99, 659.25, 783.99, 1046.5].forEach((f, i) =>
      this.tone(f, 0.5, 'triangle', 0.11, i * 0.15));
    this.tone(1318.5, 1.1, 'sine', 0.09, 1.05);
  }

  unresolved() {
    this.tone(329.63, 0.5, 'triangle', 0.09, 0, 261.63);
    this.tone(220, 0.8, 'triangle', 0.08, 0.3, 196);
  }
}
