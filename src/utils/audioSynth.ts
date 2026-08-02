// Web Audio API based romantic Bollywood-style background instrumental
// Synthesizes layered soft piano, gentle bowed string/violin swells, and warm acoustic harmonics.

class RomanticInstrumentalSynth {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private timerId: number | null = null;
  private stringTimerId: number | null = null;
  private masterGain: GainNode | null = null;
  private volume: number = 0.3;

  // Warm, deeply nostalgic Eb Major / C Minor romantic chord progression
  private chords = [
    [155.56, 233.08, 311.13, 392.00, 466.16], // Eb maj7 add9
    [130.81, 196.00, 233.08, 311.13, 392.00], // Cm7
    [174.61, 220.00, 261.63, 349.23, 440.00], // Fm7
    [116.54, 174.61, 233.08, 293.66, 349.23], // Bb7 sus4
  ];

  private currentChordIndex = 0;
  private noteIndex = 0;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Soft Piano Pluck
  public playPianoNote(freq: number, duration = 3.8, velocity = 0.2) {
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, now); // Warm octave overtone

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800 + velocity * 800, now);
      filter.frequency.exponentialRampToValueAtTime(250, now + duration);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(velocity * 0.35, now + 0.09); // Gentle attack
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      if (this.masterGain) gain.connect(this.masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration);
      osc2.stop(now + duration);
    } catch (e) {
      console.warn('Audio note error', e);
    }
  }

  // Soft Bowed Violin/String Swell
  public playStringSwell(freq: number, duration = 6) {
    if (!this.ctx || this.isMuted) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth'; // Bowed string overtone structure
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(350, now);
      filter.frequency.linearRampToValueAtTime(700, now + duration * 0.5);
      filter.frequency.linearRampToValueAtTime(250, now + duration);

      // Slow violin bow envelope
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + duration * 0.4); // Subtle background warmth
      gain.gain.linearRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      if (this.masterGain) gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      console.warn('String swell error', e);
    }
  }

  public start() {
    this.initCtx();
    if (this.isPlaying) return;
    this.isPlaying = true;

    // Arpeggiated Piano Loop
    const stepPiano = () => {
      if (!this.isPlaying) return;

      const chord = this.chords[this.currentChordIndex];
      const freq = chord[this.noteIndex % chord.length];

      const octave = Math.random() > 0.75 ? 2 : 1;
      this.playPianoNote(freq * octave, 3.5, 0.15 + Math.random() * 0.08);

      this.noteIndex++;
      if (this.noteIndex >= chord.length * 2) {
        this.noteIndex = 0;
        this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;
      }

      const delay = 900 + Math.random() * 500;
      this.timerId = window.setTimeout(stepPiano, delay);
    };

    // Slow Violin Harmony Loop
    const stepStrings = () => {
      if (!this.isPlaying) return;

      const chord = this.chords[this.currentChordIndex];
      const rootFreq = chord[0];
      this.playStringSwell(rootFreq, 7);

      this.stringTimerId = window.setTimeout(stepStrings, 6500);
    };

    stepPiano();
    stepStrings();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId) clearTimeout(this.timerId);
    if (this.stringTimerId) clearTimeout(this.stringTimerId);
    this.timerId = null;
    this.stringTimerId = null;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  public getIsPlaying() {
    return this.isPlaying;
  }

  public getIsMuted() {
    return this.isMuted;
  }
}

export const pianoSynth = new RomanticInstrumentalSynth();
