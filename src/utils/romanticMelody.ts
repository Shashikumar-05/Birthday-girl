/**
 * A tender, romantic music box / acoustic chime synthesizer using Web Audio API.
 * Acts as an elegant, zero-dependency fallback when no local mp3 file is present.
 */

class RomanticSynthesizer {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timer: number | null = null;
  private masterGain: GainNode | null = null;
  private volume: number = 0.7;

  private notes = [
    // Beautiful romantic pentatonic / Cmaj7 sequence frequencies (Hz)
    [261.63, 329.63, 392.00, 493.88], // Cmaj7 (C4, E4, G4, B4)
    [220.00, 261.63, 329.63, 392.00], // Am7 (A3, C4, E4, G4)
    [174.61, 261.63, 329.63, 392.00], // Fmaj7 (F3, C4, E4, G4)
    [196.00, 246.94, 293.66, 392.00], // G (G3, B3, D4, G4)
    [220.00, 329.63, 392.00, 523.25], // Am9 (A3, E4, G4, C5)
    [174.61, 261.63, 349.23, 440.00], // Fadd9 (F3, C4, F4, A4)
    [261.63, 329.63, 392.00, 523.25], // C (C4, E4, G4, C5)
  ];

  private currentChordIndex = 0;

  private initContext() {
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

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  private playNote(freq: number, delay: number, duration: number = 2.5) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Gentle warm tone: sine mixed with slight triangle harmonics
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

    // Warm low-pass filter
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, this.ctx.currentTime + delay);

    // Bell / chime envelope
    const startTime = this.ctx.currentTime + delay;
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.08);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.onended = () => {
      try {
        osc.disconnect();
        filter.disconnect();
        noteGain.disconnect();
      } catch {
        // Safe fallback
      }
    };

    osc.start(startTime);
    osc.stop(startTime + duration + 0.1);
  }

  private playNextChord() {
    if (!this.isPlaying) return;

    const chord = this.notes[this.currentChordIndex];
    this.currentChordIndex = (this.currentChordIndex + 1) % this.notes.length;

    // Arpeggiate chord notes with slight gentle delay
    chord.forEach((freq, i) => {
      this.playNote(freq, i * 0.22, 3.2);
    });

    // Schedule next chord in 2.2 seconds
    this.timer = window.setTimeout(() => {
      this.playNextChord();
    }, 2200);
  }

  public play() {
    this.initContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.playNextChord();
  }

  public pause() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public getIsPlaying() {
    return this.isPlaying;
  }
}

export const romanticSynthesizer = new RomanticSynthesizer();
