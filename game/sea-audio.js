// Procedural sea audio: waves, splash, a reel that creaks with tension
// and the order bell. No files, no network; M mutes everything.

export class SeaAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.waveGain = null;
  }

  ensure() {
    if (this.ctx || typeof AudioContext === 'undefined') return;
    this.ctx = new AudioContext();
    const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    this.waveGain = this.ctx.createGain();
    this.waveGain.gain.value = this.muted ? 0 : 0.05;
    source.connect(filter).connect(this.waveGain).connect(this.ctx.destination);
    source.start();
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 0.025;
    lfo.connect(lfoGain).connect(this.waveGain.gain);
    lfo.start();
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.waveGain) this.waveGain.gain.value = muted ? 0 : 0.05;
  }

  tone(freq, seconds, type, volume, slideTo) {
    if (!this.ctx || this.muted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, this.ctx.currentTime + seconds);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + seconds);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + seconds);
  }

  castWhoosh() {
    this.ensure();
    this.tone(320, 0.35, 'sine', 0.06, 90);
  }

  splash(big) {
    this.ensure();
    this.tone(big ? 180 : 260, big ? 0.5 : 0.25, 'triangle', big ? 0.14 : 0.07, 60);
  }

  bitePlink() {
    this.ensure();
    this.tone(880, 0.16, 'sine', 0.1, 1320);
  }

  reelCreak(tension) {
    if (!this.ctx || this.muted) return;
    this.tone(120 + tension * 260, 0.07, 'sawtooth', 0.018 + tension * 0.03);
  }

  snap() {
    this.ensure();
    this.tone(1400, 0.18, 'square', 0.08, 200);
  }

  orderBell() {
    this.ensure();
    this.tone(1046, 0.7, 'sine', 0.1);
    setTimeout(() => this.tone(1568, 0.9, 'sine', 0.08), 140);
  }

  coin() {
    this.ensure();
    this.tone(1320, 0.12, 'sine', 0.07, 1760);
  }
}
