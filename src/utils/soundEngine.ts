/**
 * Zero-dependency Web Audio synthesizer for subtle romantic chimes.
 * Never autoplays—only generates soft tones during explicit user interactions
 * when sound is unmuted.
 */

type AudioContextConstructor = typeof AudioContext;

class RomanticSoundEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx: AudioContextConstructor | undefined =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: AudioContextConstructor })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore resume rejection if triggered outside user gesture
      });
    }
    return this.ctx;
  }

  private playTone(
    frequency: number,
    duration: number,
    delay = 0,
    peakGain = 0.055,
    type: OscillatorType = 'sine',
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Gentle two-note sparkle chime for opening & navigation */
  public playSoftChime(isMuted: boolean): void {
    if (isMuted) return;
    this.playTone(523.25, 0.35, 0, 0.045, 'sine'); // C5
    this.playTone(659.25, 0.48, 0.09, 0.045, 'triangle'); // E5
  }

  /** Light playful upward blip when the NO button dodges */
  public playDodgePop(isMuted: boolean): void {
    if (isMuted) return;
    this.playTone(440, 0.14, 0, 0.03, 'triangle');
    this.playTone(587.33, 0.16, 0.05, 0.025, 'sine');
  }

  /** Warm ascending romantic arpeggio on YES */
  public playCelebrationChord(isMuted: boolean): void {
    if (isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51]; // C5 E5 G5 C6 E6
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.65, idx * 0.075, 0.048, idx % 2 === 0 ? 'sine' : 'triangle');
    });
  }

  /** Delicate harp sweep when opening the keepsake envelope */
  public playEnvelopeOpen(isMuted: boolean): void {
    if (isMuted) return;
    const notes = [587.33, 739.99, 880, 1174.66]; // D5 F#5 A5 D6
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.55, idx * 0.085, 0.04, 'sine');
    });
  }
}

export const soundEngine = new RomanticSoundEngine();
