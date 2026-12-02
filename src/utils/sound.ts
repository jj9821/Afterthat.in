// Web Audio API Synthesizer for subtle maximalist UI soundscapes
// Zero external asset dependencies, zero bandwidth overhead.

class SoundManager {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;
  private unlockBound = false;

  constructor() {
    if (typeof window !== "undefined") {
      this.init();
      this.bindUnlockListeners();
    }
  }

  private bindUnlockListeners() {
    if (this.unlockBound) return;
    this.unlockBound = true;

    const unlock = () => {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === "running") {
        removeListeners();
      } else if (this.ctx.state === "suspended") {
        this.ctx.resume().then(() => {
          if (this.ctx?.state === "running") {
            removeListeners();
          }
        }).catch(() => {});
      }
    };

    const removeListeners = () => {
      window.removeEventListener("pointerdown", unlock, true);
      window.removeEventListener("keydown", unlock, true);
      window.removeEventListener("touchstart", unlock, true);
      window.removeEventListener("click", unlock, true);
    };

    window.addEventListener("pointerdown", unlock, { capture: true, passive: true });
    window.addEventListener("keydown", unlock, { capture: true, passive: true });
    window.addEventListener("touchstart", unlock, { capture: true, passive: true });
    window.addEventListener("click", unlock, { capture: true, passive: true });
  }

  private init() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  private withReadyContext(fn: (ctx: AudioContext) => void, force = false) {
    if (!force && !this.enabled) return;
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume().then(() => {
        if ((force || this.enabled) && this.ctx && this.ctx.state === "running") {
          fn(this.ctx);
        }
      }).catch(() => {});
      return;
    }

    fn(this.ctx);
  }

  public toggle(): boolean {
    this.init();
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.playActivate();
    }
    return this.enabled;
  }

  public playHover() {
    this.withReadyContext((ctx) => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.04);

        gain.gain.setValueAtTime(0.03, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } catch {
        // Ignore audio context errors
      }
    });
  }

  public playClick() {
    this.withReadyContext((ctx) => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.09);

        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } catch {
        // Ignore
      }
    });
  }

  public playActivate() {
    this.withReadyContext((ctx) => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);

        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.16);
      } catch {
        // Ignore
      }
    }, true);
  }

  public playHeavyImpact() {
    this.withReadyContext((ctx) => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(90, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(25, ctx.currentTime + 0.35);

        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.36);
      } catch {
        // Ignore
      }
    });
  }

  public playShutter() {
    this.withReadyContext((ctx) => {
      try {
        // Multi-layer shutter click
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = "square";
        osc1.frequency.setValueAtTime(320, ctx.currentTime);
        osc1.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.06);

        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(950, ctx.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.05);

        gain.gain.setValueAtTime(0.09, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.07);
        osc2.stop(ctx.currentTime + 0.07);
      } catch {
        // Ignore
      }
    });
  }
}

export const sound = new SoundManager();
