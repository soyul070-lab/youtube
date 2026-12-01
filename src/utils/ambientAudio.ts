import { MoodId } from '../types/orbit';

/**
 * Lightweight Web Audio API ambient resonance synthesizer tailored to each emotional orbit.
 * Starts strictly on explicit user interaction and cleans up oscillators cleanly.
 */
class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private nodes: AudioNode[] = [];
  private intervalId: number | null = null;
  private active = false;

  public start(mood: MoodId): void {
    this.stop();

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 1.4);
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.active = true;

    const chordMap: Record<MoodId, number[]> = {
      calm: [146.83, 220.0, 293.66, 369.99], // Dmaj7 warm open pad
      focus: [164.81, 246.94, 329.63, 415.3], // Emaj7 crystalline drone
      energy: [130.81, 196.0, 261.63, 392.0], // C5 driving fifths
      night: [110.0, 164.81, 207.65, 261.63], // Am9 warm lounge resonance
    };

    const freqs = chordMap[mood];
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(mood === 'energy' ? 1100 : 620, ctx.currentTime);
    filter.Q.setValueAtTime(1.2, ctx.currentTime);
    filter.connect(masterGain);
    this.nodes.push(filter);

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      osc.type = mood === 'energy' && idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime((idx - 1.5) * 4, ctx.currentTime);

      oscGain.gain.setValueAtTime(0.22 / freqs.length, ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();

      this.nodes.push(osc, oscGain);
    });

    if (mood === 'energy' || mood === 'focus') {
      const pulseFreq = mood === 'energy' ? 523.25 : 659.25;
      const periodMs = mood === 'energy' ? 750 : 2400;
      this.intervalId = window.setInterval(() => {
        if (!this.ctx || !this.masterGain || !this.active) return;
        const now = this.ctx.currentTime;
        const ping = this.ctx.createOscillator();
        const pingGain = this.ctx.createGain();
        ping.type = 'sine';
        ping.frequency.setValueAtTime(pulseFreq, now);
        pingGain.gain.setValueAtTime(0.0001, now);
        pingGain.gain.exponentialRampToValueAtTime(0.035, now + 0.04);
        pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
        ping.connect(pingGain);
        pingGain.connect(this.masterGain);
        ping.start(now);
        ping.stop(now + 0.95);
      }, periodMs);
    }
  }

  public stop(): void {
    this.active = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.ctx && this.masterGain) {
      try {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
      } catch {
        // Ignore already-closed audio context
      }
    }
    const oldNodes = this.nodes;
    const oldCtx = this.ctx;
    this.nodes = [];
    this.ctx = null;
    this.masterGain = null;

    window.setTimeout(() => {
      oldNodes.forEach((node) => {
        try {
          if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
            (node as OscillatorNode).stop();
          }
          node.disconnect();
        } catch {
          // Ignore cleanup errors
        }
      });
      if (oldCtx && oldCtx.state !== 'closed') {
        oldCtx.close().catch(() => undefined);
      }
    }, 180);
  }
}

export const ambientSoundEngine = new AmbientSoundEngine();
