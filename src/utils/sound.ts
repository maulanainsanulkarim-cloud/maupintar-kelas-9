// Procedural Minecraft SFX and Web Speech API Audio Guide Engine

type AudioListener = () => void;

class SoundEngine {
  private audioCtx: AudioContext | null = null;
  private sfxMuted: boolean = false;
  private autoDubbing: boolean = true;
  private speechRate: number = 1.0; // 1.0 = Normal, 0.78 = Pelan
  private isSpeakingState: boolean = false;
  private listeners: Set<AudioListener> = new Set();
  private hasTriggeredWelcome: boolean = false;

  public subscribe(fn: AudioListener): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  public unlockAudio() {
    this.getContext();
  }

  public setMuted(muted: boolean) {
    this.sfxMuted = muted;
    this.notify();
  }

  public isMuted(): boolean {
    return this.sfxMuted;
  }

  public setAutoDubbing(enabled: boolean) {
    this.autoDubbing = enabled;
    if (!enabled) {
      this.stopSpeech();
    }
    this.notify();
  }

  public isAutoDubbing(): boolean {
    return this.autoDubbing;
  }

  public setSpeechRate(rate: number) {
    this.speechRate = rate;
    this.notify();
  }

  public getSpeechRate(): number {
    return this.speechRate;
  }

  public isSpeaking(): boolean {
    return this.isSpeakingState;
  }

  public hasWelcomed(): boolean {
    return this.hasTriggeredWelcome;
  }

  public markWelcomed() {
    this.hasTriggeredWelcome = true;
  }

  // Authentic Minecraft GUI Click (crisp square/triangle pop)
  public playClick() {
    if (this.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.045);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.045);
    } catch {
      // ignore audio errors
    }
  }

  // Minecraft Block Place Thud (oak/stone thud)
  public playBlockPlace() {
    if (this.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.09);

      gain.gain.setValueAtTime(0.32, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch {
      // ignore
    }
  }

  // Minecraft XP Orb Pickup chime (when answering or toggling pledge)
  public playXpOrb() {
    if (this.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const baseFreq = 680 + Math.random() * 140;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
      osc.frequency.setValueAtTime(baseFreq * 1.35, ctx.currentTime + 0.06);

      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } catch {
      // ignore
    }
  }

  // Minecraft Level-Up / Challenge Complete Fanfare
  public playLevelUp() {
    if (this.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const startAt = ctx.currentTime + idx * 0.09;
        osc.frequency.setValueAtTime(freq, startAt);

        gain.gain.setValueAtTime(0.22, startAt);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.28);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startAt);
        osc.stop(startAt + 0.28);
      });
    } catch {
      // ignore
    }
  }

  // Redstone Alert / Anti-Cheat Buzz
  public playWarningBeep() {
    if (this.sfxMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, ctx.currentTime);
      osc.frequency.setValueAtTime(190, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch {
      // ignore
    }
  }

  public speak(text: string, lang: 'id-ID' | 'en-US' = 'id-ID', force: boolean = false, onEnd?: () => void) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!force && !this.autoDubbing) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = this.speechRate;
      utterance.pitch = 1.02;

      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        const prefix = lang === 'en-US' ? 'en' : 'id';
        const matched = voices.find(v => v.lang.toLowerCase().startsWith(prefix));
        if (matched) utterance.voice = matched;
      }

      utterance.onstart = () => {
        this.isSpeakingState = true;
        this.notify();
      };
      utterance.onend = () => {
        this.isSpeakingState = false;
        this.notify();
        if (onEnd) onEnd();
      };
      utterance.onerror = () => {
        this.isSpeakingState = false;
        this.notify();
      };

      this.isSpeakingState = true;
      this.notify();
      window.speechSynthesis.speak(utterance);
    } catch {
      this.isSpeakingState = false;
      this.notify();
    }
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeakingState = false;
    this.notify();
  }
}

export const soundEngine = new SoundEngine();
