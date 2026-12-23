// Polyphonic Web Audio API synthesizer for warm orchestral Christmas instrumental music.
// Uses a procedurally generated hall impulse response so the sound has real concert-hall warmth
// with zero external audio dependencies.

interface NoteEvent {
  time: number; // in beats
  duration: number; // in beats
  melody?: number; // MIDI note
  harmony?: number[]; // MIDI notes for harp/strings
  bass?: number; // MIDI note
  bell?: boolean;
}

const midiToFreq = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

// Dignified, warm arrangement of "Silent Night" (6/8 lilt, 68 BPM) + graceful Winter Waltz coda
const ARRANGEMENT: NoteEvent[] = [
  // Phrase 1: G4 . A4 G4 | E4
  { time: 0, duration: 3, melody: 67, harmony: [60, 64, 67], bass: 48, bell: true },
  { time: 1.5, duration: 0.5, melody: 69 },
  { time: 2, duration: 1, melody: 67 },
  { time: 3, duration: 3, melody: 64, harmony: [60, 64, 67], bass: 48 },

  // Phrase 2: G4 . A4 G4 | E4
  { time: 6, duration: 3, melody: 67, harmony: [60, 64, 67], bass: 48, bell: true },
  { time: 7.5, duration: 0.5, melody: 69 },
  { time: 8, duration: 1, melody: 67 },
  { time: 9, duration: 3, melody: 64, harmony: [60, 64, 67], bass: 48 },

  // Phrase 3: D5 D5 | B4
  { time: 12, duration: 2, melody: 74, harmony: [59, 62, 67], bass: 43, bell: true },
  { time: 14, duration: 1, melody: 74 },
  { time: 15, duration: 3, melody: 71, harmony: [59, 62, 67], bass: 43 },

  // Phrase 4: C5 C5 | G4
  { time: 18, duration: 2, melody: 72, harmony: [60, 64, 67], bass: 48, bell: true },
  { time: 20, duration: 1, melody: 72 },
  { time: 21, duration: 3, melody: 67, harmony: [60, 64, 67], bass: 48 },

  // Phrase 5: A4 A4 | C5 . B4 A4
  { time: 24, duration: 2, melody: 69, harmony: [60, 65, 69], bass: 41, bell: true },
  { time: 26, duration: 1, melody: 69 },
  { time: 27, duration: 1.5, melody: 72, harmony: [60, 65, 69], bass: 41 },
  { time: 28.5, duration: 0.5, melody: 71 },
  { time: 29, duration: 1, melody: 69 },

  // Phrase 6: G4 . A4 G4 | E4
  { time: 30, duration: 1.5, melody: 67, harmony: [60, 64, 67], bass: 48, bell: true },
  { time: 31.5, duration: 0.5, melody: 69 },
  { time: 32, duration: 1, melody: 67 },
  { time: 33, duration: 3, melody: 64, harmony: [60, 64, 67], bass: 48 },

  // Phrase 7: A4 A4 | C5 . B4 A4
  { time: 36, duration: 2, melody: 69, harmony: [60, 65, 69], bass: 41, bell: true },
  { time: 38, duration: 1, melody: 69 },
  { time: 39, duration: 1.5, melody: 72, harmony: [60, 65, 69], bass: 41 },
  { time: 40.5, duration: 0.5, melody: 71 },
  { time: 41, duration: 1, melody: 69 },

  // Phrase 8: G4 . A4 G4 | E4
  { time: 42, duration: 1.5, melody: 67, harmony: [60, 64, 67], bass: 48, bell: true },
  { time: 43.5, duration: 0.5, melody: 69 },
  { time: 44, duration: 1, melody: 67 },
  { time: 45, duration: 3, melody: 64, harmony: [60, 64, 67], bass: 48 },

  // Phrase 9: D5 D5 | F5 . D5 B4 | C5 | E5
  { time: 48, duration: 2, melody: 74, harmony: [59, 62, 67], bass: 43, bell: true },
  { time: 50, duration: 1, melody: 74 },
  { time: 51, duration: 1.5, melody: 77, harmony: [62, 65, 71], bass: 43 },
  { time: 52.5, duration: 0.5, melody: 74 },
  { time: 53, duration: 1, melody: 71 },
  { time: 54, duration: 3, melody: 72, harmony: [60, 64, 67], bass: 48, bell: true },
  { time: 57, duration: 3, melody: 76, harmony: [64, 67, 72], bass: 48 },

  // Phrase 10: C5 . G4 E4 | G4 . F4 D4 | C4
  { time: 60, duration: 1.5, melody: 72, harmony: [60, 64, 67], bass: 48, bell: true },
  { time: 61.5, duration: 0.5, melody: 67 },
  { time: 62, duration: 1, melody: 64 },
  { time: 63, duration: 1.5, melody: 67, harmony: [59, 62, 65], bass: 43 },
  { time: 64.5, duration: 0.5, melody: 65 },
  { time: 65, duration: 1, melody: 62 },
  { time: 66, duration: 6, melody: 60, harmony: [60, 64, 67, 72], bass: 48, bell: true },

  // Gentle sparkling bridge: celebratory music-box theme ("We Wish You a Merry Christmas" slow waltz)
  { time: 72, duration: 1, melody: 67, harmony: [60, 64, 67], bass: 48, bell: true },
  { time: 73, duration: 1, melody: 72 },
  { time: 74, duration: 0.5, melody: 72 },
  { time: 74.5, duration: 0.5, melody: 74 },
  { time: 75, duration: 0.5, melody: 72 },
  { time: 75.5, duration: 0.5, melody: 71 },
  { time: 76, duration: 1, melody: 69, harmony: [60, 65, 69], bass: 41, bell: true },
  { time: 77, duration: 1, melody: 69 },

  { time: 78, duration: 1, melody: 69 },
  { time: 79, duration: 1, melody: 74, harmony: [62, 65, 69], bass: 50, bell: true },
  { time: 80, duration: 0.5, melody: 74 },
  { time: 80.5, duration: 0.5, melody: 76 },
  { time: 81, duration: 0.5, melody: 74 },
  { time: 81.5, duration: 0.5, melody: 72 },
  { time: 82, duration: 1, melody: 71, harmony: [59, 62, 67], bass: 43, bell: true },
  { time: 83, duration: 1, melody: 67 },

  { time: 84, duration: 1, melody: 67 },
  { time: 85, duration: 1, melody: 76, harmony: [60, 64, 67], bass: 45, bell: true },
  { time: 86, duration: 0.5, melody: 76 },
  { time: 86.5, duration: 0.5, melody: 77 },
  { time: 87, duration: 0.5, melody: 76 },
  { time: 87.5, duration: 0.5, melody: 74 },
  { time: 88, duration: 1, melody: 72, harmony: [60, 65, 69], bass: 41 },
  { time: 89, duration: 1, melody: 69 },

  { time: 90, duration: 0.5, melody: 67 },
  { time: 90.5, duration: 0.5, melody: 67 },
  { time: 91, duration: 1, melody: 69, harmony: [62, 65, 69], bass: 43, bell: true },
  { time: 92, duration: 1, melody: 74 },
  { time: 93, duration: 1, melody: 71, harmony: [59, 62, 67], bass: 43 },
  { time: 94, duration: 4, melody: 72, harmony: [60, 64, 67, 72], bass: 48, bell: true },
];

const TOTAL_BEATS = 99;
const SECONDS_PER_BEAT = 0.62; // Warm, dignified ceremonial tempo

class ChristmasMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private isDucked = false;
  private currentLoopStart = 0;
  private nextEventIndex = 0;
  private readonly normalVolume = 0.62;
  private readonly duckedVolume = 0.12;

  private applyTargetGain(fadeSec: number): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const target = this.isDucked ? this.duckedVolume : this.normalVolume;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + fadeSec);
  }

  public setDucking(ducked: boolean): void {
    if (this.isDucked === ducked) return;
    this.isDucked = ducked;
    this.applyTargetGain(ducked ? 0.45 : 0.95);
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.68;
      this.dryGain.connect(this.masterGain);

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.42;
      this.wetGain.connect(this.masterGain);

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createHallImpulse(this.ctx, 2.8, 2.4);
      this.reverbNode.connect(this.wetGain);
    }
    return this.ctx;
  }

  private createHallImpulse(ctx: AudioContext, duration: number, decay: number): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay) * (1 - Math.exp(-i / (sampleRate * 0.015)));
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }
    return impulse;
  }

  private playCelesta(time: number, midi: number, durSec: number): void {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;
    const freq = midiToFreq(midi);

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, time);

    overtoneGain.gain.setValueAtTime(0.06, time);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, time + Math.min(durSec * 0.9, 1.4));

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.18, time + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.05, time + 0.32);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + durSec + 0.9);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);

    gain.connect(this.dryGain);
    gain.connect(this.reverbNode);

    osc.start(time);
    overtone.start(time);
    const stopAt = time + durSec + 1.0;
    osc.stop(stopAt);
    overtone.stop(stopAt);
  }

  private playStringPad(time: number, notes: number[], durSec: number): void {
    if (!this.ctx || !this.reverbNode || !this.dryGain) return;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, time);
    filter.Q.value = 0.7;

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, time);
    padGain.gain.linearRampToValueAtTime(0.048, time + 0.55);
    padGain.gain.setValueAtTime(0.04, time + Math.max(durSec - 0.35, 0.6));
    padGain.gain.exponentialRampToValueAtTime(0.0001, time + durSec + 1.1);

    filter.connect(padGain);
    padGain.connect(this.dryGain);
    padGain.connect(this.reverbNode);

    notes.forEach((midi, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      // Subtle stereo-warm chorus detuning
      osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, time);
      osc.frequency.setValueAtTime(midiToFreq(midi), time);
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + durSec + 1.2);

      // Gentle harp arpeggio pluck layered on chord start
      this.playHarpPluck(time + idx * 0.14, midi + 12, durSec * 0.8);
    });
  }

  private playHarpPluck(time: number, midi: number, durSec: number): void {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.055, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(durSec, 1.4));

    osc.connect(gain);
    gain.connect(this.dryGain);
    gain.connect(this.reverbNode);

    osc.start(time);
    osc.stop(time + Math.max(durSec, 1.4) + 0.15);
  }

  private playBassNote(time: number, midi: number, durSec: number): void {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.095, time + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + durSec + 0.6);

    osc.connect(gain);
    gain.connect(this.dryGain);
    gain.connect(this.reverbNode);

    osc.start(time);
    osc.stop(time + durSec + 0.7);
  }

  private playWinterChime(time: number): void {
    if (!this.ctx || !this.reverbNode) return;
    // Ultra-delicate high crystalline sparkle
    const freqs = [2093, 2637, 3136];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.reverbNode) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, time + idx * 0.035);
      gain.gain.setValueAtTime(0.0001, time + idx * 0.035);
      gain.gain.linearRampToValueAtTime(0.011, time + idx * 0.035 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + idx * 0.035 + 0.55);
      osc.connect(gain);
      gain.connect(this.reverbNode);
      osc.start(time + idx * 0.035);
      osc.stop(time + idx * 0.035 + 0.65);
    });
  }

  private schedule = (): void => {
    if (!this.isPlaying || !this.ctx) return;
    const lookAhead = 0.6;
    const now = this.ctx.currentTime;

    while (this.isPlaying) {
      const event = ARRANGEMENT[this.nextEventIndex];
      const eventTime = this.currentLoopStart + event.time * SECONDS_PER_BEAT;
      if (eventTime > now + lookAhead) break;

      if (eventTime >= now - 0.1) {
        const durSec = event.duration * SECONDS_PER_BEAT;
        if (event.melody !== undefined) {
          this.playCelesta(eventTime, event.melody, durSec);
        }
        if (event.harmony) {
          this.playStringPad(eventTime, event.harmony, Math.max(durSec, 3 * SECONDS_PER_BEAT));
        }
        if (event.bass !== undefined) {
          this.playBassNote(eventTime, event.bass, Math.max(durSec, 3 * SECONDS_PER_BEAT));
        }
        if (event.bell) {
          this.playWinterChime(eventTime);
        }
      }

      this.nextEventIndex++;
      if (this.nextEventIndex >= ARRANGEMENT.length) {
        this.nextEventIndex = 0;
        this.currentLoopStart += TOTAL_BEATS * SECONDS_PER_BEAT;
      }
    }
  };

  public async start(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;

    const now = ctx.currentTime;
    this.currentLoopStart = now + 0.15;
    this.nextEventIndex = 0;

    const target = this.isDucked ? this.duckedVolume : this.normalVolume;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + 1.4);

    this.schedule();
    if (this.timerId !== null) window.clearInterval(this.timerId);
    this.timerId = window.setInterval(this.schedule, 180);
  }

  public stop(): void {
    if (!this.ctx || !this.masterGain) {
      this.isPlaying = false;
      return;
    }
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const christmasMusic = new ChristmasMusicPlayer();
