import { JAZZ_TRACKS, JazzTrack, midiToFrequency } from './jazzTracks';

/**
 * Web Audio API Calming Smooth Jazz Synthesizer
 * Synthesizes warm Fender-Rhodes-like electric piano chords, soft upright acoustic bass,
 * brushed ride percussion, and lyrical pentatonic jazz melodies with warm stereo echo.
 */
export class CalmingJazzEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private warmthFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private timerId: number | null = null;
  private isPlaying = false;
  private trackIndex = 0;
  private stepCount = 0;
  private chordIndex = 0;
  private volume = 0.55;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master chain: Warmth Lowpass -> Compressor -> MasterGain -> Destination
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 18;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.02;
      compressor.release.value = 0.25;

      this.warmthFilter = this.ctx.createBiquadFilter();
      this.warmthFilter.type = 'lowpass';
      this.warmthFilter.frequency.value = 2800;
      this.warmthFilter.Q.value = 0.6;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      // Soft analog tape echo for calm lounge depth
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.34;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.24;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.22;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1400;

      this.warmthFilter.connect(compressor);
      this.warmthFilter.connect(this.delayNode);
      this.delayNode.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(this.delayNode);
      delayFilter.connect(delayWet);
      delayWet.connect(compressor);

      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.noiseBuffer = this.createSoftNoiseBuffer(this.ctx);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createSoftNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.12;
    }
    return buffer;
  }

  private playRhodesNote(freq: number, startTime: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.warmthFilter) return;

    const oscBody = this.ctx.createOscillator();
    const oscTine = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const tineGain = this.ctx.createGain();

    oscBody.type = 'sine';
    oscBody.frequency.setValueAtTime(freq, startTime);

    // Subtle bell tine harmonic
    oscTine.type = 'triangle';
    oscTine.frequency.setValueAtTime(freq * 2, startTime);

    tineGain.gain.setValueAtTime(peakGain * 0.22, startTime);
    tineGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.28);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peakGain, startTime + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(peakGain * 0.35, startTime + duration * 0.55);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscBody.connect(noteGain);
    oscTine.connect(tineGain);
    tineGain.connect(noteGain);
    noteGain.connect(this.warmthFilter);

    oscBody.start(startTime);
    oscTine.start(startTime);
    oscBody.stop(startTime + duration + 0.05);
    oscTine.stop(startTime + duration + 0.05);
  }

  private playUprightBass(freq: number, startTime: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.warmthFilter) return;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    // Gentle upright slide into pitch
    osc.frequency.setValueAtTime(freq * 0.985, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.045);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, startTime);
    filter.frequency.exponentialRampToValueAtTime(210, startTime + duration * 0.8);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.warmthFilter);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  private playBrushedHat(startTime: number, accent: boolean) {
    if (!this.ctx || !this.warmthFilter || !this.noiseBuffer) return;

    const source = this.ctx.createBufferSource();
    source.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = accent ? 4800 : 3600;
    filter.Q.value = 1.4;

    const gain = this.ctx.createGain();
    const peak = accent ? 0.045 : 0.024;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + (accent ? 0.14 : 0.08));

    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.warmthFilter);

    source.start(startTime);
    source.stop(startTime + 0.18);
  }

  private scheduleBeat(track: JazzTrack) {
    if (!this.ctx || !this.isPlaying) return;

    const beatDuration = 60 / track.bpm;
    const now = this.ctx.currentTime + 0.05;
    const chord = track.chords[this.chordIndex % track.chords.length];
    const beatInBar = this.stepCount % chord.beats;

    // Beat 0: lush rolled Rhodes chord + upright bass root
    if (beatInBar === 0) {
      chord.notes.forEach((midi, idx) => {
        const strumDelay = idx * 0.026;
        this.playRhodesNote(
          midiToFrequency(midi),
          now + strumDelay,
          beatDuration * (chord.beats - 0.15),
          0.065
        );
      });
      this.playUprightBass(
        midiToFrequency(chord.bass),
        now,
        beatDuration * 1.85,
        0.18
      );
    }

    // Walking bass passing note on beat 2 or 3
    if (beatInBar === 2 || (chord.beats === 3 && beatInBar === 2)) {
      const passingMidi = chord.bass + (beatInBar === 2 ? 7 : 5);
      this.playUprightBass(midiToFrequency(passingMidi), now, beatDuration * 0.95, 0.14);
    }

    // Soft comping chord echo on upbeat
    if (beatInBar === 1 && Math.random() > 0.35) {
      const syncopation = beatDuration * track.swingRatio;
      const topNotes = chord.notes.slice(1, 4);
      topNotes.forEach((midi, idx) => {
        this.playRhodesNote(
          midiToFrequency(midi),
          now + syncopation + idx * 0.018,
          beatDuration * 0.9,
          0.036
        );
      });
    }

    // Gentle jazz brush percussion
    this.playBrushedHat(now, beatInBar === 1 || beatInBar === 3);
    if (beatInBar === 1 || beatInBar === 2) {
      this.playBrushedHat(now + beatDuration * track.swingRatio, false);
    }

    // Lyrical improvisational melody (sparse & calming, lots of breathing room)
    if (Math.random() > 0.38) {
      const pool = track.melodyPool;
      const picked = pool[(this.stepCount * 3 + Math.floor(Math.random() * 3)) % pool.length];
      const offset = beatInBar % 2 === 0 ? 0 : beatDuration * (track.swingRatio * 0.5);
      this.playRhodesNote(
        midiToFrequency(picked),
        now + offset,
        beatDuration * 1.6,
        0.055
      );
    }

    this.stepCount += 1;
    if (this.stepCount % chord.beats === 0) {
      this.chordIndex = (this.chordIndex + 1) % track.chords.length;
    }
  }

  public start(trackIndex: number) {
    this.stop();
    this.trackIndex = trackIndex;
    this.stepCount = 0;
    this.chordIndex = 0;
    this.ensureContext();
    this.isPlaying = true;

    const track = JAZZ_TRACKS[this.trackIndex] ?? JAZZ_TRACKS[0];
    const intervalMs = Math.round((60 / track.bpm) * 1000);

    this.scheduleBeat(track);
    this.timerId = window.setInterval(() => {
      if (this.isPlaying) {
        const activeTrack = JAZZ_TRACKS[this.trackIndex] ?? JAZZ_TRACKS[0];
        this.scheduleBeat(activeTrack);
      }
    }, intervalMs);
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public setVolume(value: number) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public dispose() {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
