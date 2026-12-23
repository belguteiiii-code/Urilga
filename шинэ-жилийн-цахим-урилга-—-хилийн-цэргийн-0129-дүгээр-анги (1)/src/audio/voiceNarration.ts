import { youtubeMusic } from './youtubeMusic';

export const VOICE_AUDIO_SRC = '/assets/aistudio/001_7d06fc54.m4a';
// Skips the brief mic tap / room silence detected in the first ~0.70s of the recording
export const VOICE_START_SEC = 0.72;
export const VOICE_END_SEC = 18.24;

// Phrase boundaries measured from the recording's natural pauses (silencedetect)
export const VOICE_PHRASE_TIMINGS = [
  { start: 0.72, end: 4.55 },
  { start: 4.55, end: 10.45 },
  { start: 10.45, end: 18.24 },
] as const;

export interface VoiceState {
  isPlaying: boolean;
  phraseIndex: number; // -1 when idle/finished, 0..2 while speaking
  progress: number; // 0..1 across the spoken segment
}

type VoiceListener = (state: VoiceState) => void;

class VoiceNarrationController {
  private audio: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqData: Float32Array<ArrayBuffer> | null = null;
  private gainNode: GainNode | null = null;
  private readonly targetVoiceGain = 1.25;
  private isPrimed = false;
  private isPlaying = false;
  private rafId: number | null = null;
  private listener: VoiceListener | null = null;
  private onEndedCallback: (() => void) | null = null;
  private lastPhrase = -1;
  private graphReady = false;

  public setListener(cb: VoiceListener | null): void {
    this.listener = cb;
  }

  public setOnEnded(cb: (() => void) | null): void {
    this.onEndedCallback = cb;
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio(VOICE_AUDIO_SRC);
      el.preload = 'auto';
      el.crossOrigin = 'anonymous';
      el.setAttribute('playsinline', '');
      el.volume = 1;

      el.addEventListener('ended', this.handleNaturalEnd);
      el.addEventListener('pause', this.handlePaused);
      this.audio = el;
    }
    return this.audio;
  }

  // Natural de-echo vocal chain: cuts boomy room resonance & avoids compression that lifts reverb tails
  private ensureVocalGraph(): void {
    if (this.graphReady || !this.audio || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = this.ctx ?? new AudioCtx();
      this.ctx = ctx;

      const source = ctx.createMediaElementSource(this.audio);
      this.sourceNode = source;

      // Trim low-end room rumble and chesty echo buildup
      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 125;
      highpass.Q.value = 0.7;

      // Cut hollow indoor room-ring ("цуурай") around 420 Hz
      const roomCut = ctx.createBiquadFilter();
      roomCut.type = 'peaking';
      roomCut.frequency.value = 420;
      roomCut.Q.value = 1.2;
      roomCut.gain.value = -4.0;

      // Soften bright wall reflections / slapback hiss above 5.5 kHz
      const reflectionTamer = ctx.createBiquadFilter();
      reflectionTamer.type = 'highshelf';
      reflectionTamer.frequency.value = 5500;
      reflectionTamer.gain.value = -3.0;

      // Measure live level for gentle downward expansion (softens echo tails between phrases)
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      this.analyser = analyser;
      this.freqData = new Float32Array(new ArrayBuffer(analyser.fftSize * 4));

      // Clean gain stage without lifting quiet room tail noise
      const gain = ctx.createGain();
      gain.gain.value = this.targetVoiceGain;
      this.gainNode = gain;

      source.connect(highpass);
      highpass.connect(roomCut);
      roomCut.connect(reflectionTamer);
      reflectionTamer.connect(analyser);
      analyser.connect(gain);
      gain.connect(ctx.destination);

      this.graphReady = true;
    } catch {
      // Fallback: plain HTMLAudioElement playback at full volume
      this.graphReady = false;
    }
  }

  private emit(state: VoiceState): void {
    this.listener?.(state);
  }

  private stopProgressLoop(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private computePhraseIndex(time: number): number {
    for (let i = 0; i < VOICE_PHRASE_TIMINGS.length; i++) {
      const seg = VOICE_PHRASE_TIMINGS[i];
      if (time >= seg.start && time < seg.end) return i;
    }
    if (time >= VOICE_END_SEC) return -1;
    return 0;
  }

  private applyGentleEchoExpander(): void {
    if (!this.analyser || !this.freqData || !this.gainNode || !this.ctx) return;
    this.analyser.getFloatTimeDomainData(this.freqData);
    let sumSq = 0;
    for (let i = 0; i < this.freqData.length; i++) {
      const sample = this.freqData[i];
      sumSq += sample * sample;
    }
    const rms = Math.sqrt(sumSq / this.freqData.length);
    // Keep normal speech untouched; gently attenuate quiet room-echo tails below threshold
    let factor = 1.0;
    if (rms < 0.022) {
      const ratio = Math.max(rms / 0.022, 0);
      factor = 0.28 + 0.72 * ratio * ratio;
    }
    const desired = this.targetVoiceGain * factor;
    this.gainNode.gain.setTargetAtTime(desired, this.ctx.currentTime, rms < 0.022 ? 0.09 : 0.025);
  }

  private tick = (): void => {
    if (!this.audio || !this.isPlaying) return;
    this.applyGentleEchoExpander();

    const t = this.audio.currentTime;
    const dur =
      Number.isFinite(this.audio.duration) && this.audio.duration > VOICE_START_SEC
        ? this.audio.duration
        : VOICE_END_SEC;

    const phraseIndex = this.computePhraseIndex(t);
    const progress = Math.min(
      Math.max((t - VOICE_START_SEC) / (dur - VOICE_START_SEC), 0),
      1
    );

    if (phraseIndex !== this.lastPhrase || Math.random() < 0.25) {
      this.lastPhrase = phraseIndex;
      this.emit({ isPlaying: true, phraseIndex, progress });
    }

    this.rafId = window.requestAnimationFrame(this.tick);
  };

  private finishPlayback(natural: boolean): void {
    this.isPlaying = false;
    this.lastPhrase = -1;
    this.stopProgressLoop();
    if (this.audio) {
      try {
        this.audio.pause();
      } catch {
        // Ignore pause errors
      }
    }
    youtubeMusic.setDucking(false);
    this.emit({ isPlaying: false, phraseIndex: -1, progress: 0 });
    if (natural) {
      this.onEndedCallback?.();
    }
  }

  private handleNaturalEnd = (): void => {
    if (this.isPlaying) {
      this.finishPlayback(true);
    }
  };

  private handlePaused = (): void => {
    if (this.isPlaying && this.audio && this.audio.ended) {
      this.finishPlayback(true);
    }
  };

  // Call synchronously inside the user's "Урилга нээх" click to unlock mobile autoplay
  public prime(): void {
    if (this.isPrimed) return;
    const el = this.ensureAudio();
    if (!el) return;

    this.ensureVocalGraph();
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }

    const prevMuted = el.muted;
    el.muted = true;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        el.pause();
        el.currentTime = VOICE_START_SEC;
        el.muted = prevMuted;
        this.isPrimed = true;
      }).catch(() => {
        el.muted = prevMuted;
      });
    } else {
      el.muted = prevMuted;
      this.isPrimed = true;
    }
  }

  public async play(): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return false;

    this.ensureVocalGraph();
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch {
        // Ignore resume failure
      }
    }

    try {
      el.muted = false;
      el.currentTime = VOICE_START_SEC;

      if (this.gainNode && this.ctx) {
        const now = this.ctx.currentTime;
        this.gainNode.gain.cancelScheduledValues(now);
        this.gainNode.gain.setValueAtTime(0.05, now);
        this.gainNode.gain.linearRampToValueAtTime(this.targetVoiceGain, now + 0.16);
      }

      // Smoothly duck background music just as voiceover begins
      youtubeMusic.setDucking(true);

      await el.play();
      this.isPlaying = true;
      this.isPrimed = true;
      this.lastPhrase = 0;
      this.emit({ isPlaying: true, phraseIndex: 0, progress: 0 });
      this.stopProgressLoop();
      this.rafId = window.requestAnimationFrame(this.tick);
      return true;
    } catch {
      youtubeMusic.setDucking(false);
      this.isPlaying = false;
      this.emit({ isPlaying: false, phraseIndex: -1, progress: 0 });
      return false;
    }
  }

  public stop(): void {
    if (!this.isPlaying && !this.audio) return;
    this.finishPlayback(false);
    if (this.audio) {
      try {
        this.audio.currentTime = VOICE_START_SEC;
      } catch {
        // Ignore seek errors
      }
    }
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public destroy(): void {
    this.stop();
    this.stopProgressLoop();
    if (this.audio) {
      this.audio.removeEventListener('ended', this.handleNaturalEnd);
      this.audio.removeEventListener('pause', this.handlePaused);
      this.audio.src = '';
      this.audio = null;
    }
    if (this.sourceNode) {
      try {
        this.sourceNode.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      this.sourceNode = null;
    }
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.analyser = null;
    this.freqData = null;
    this.gainNode = null;
    this.graphReady = false;
    this.listener = null;
    this.onEndedCallback = null;
  }
}

export const voiceNarration = new VoiceNarrationController();
