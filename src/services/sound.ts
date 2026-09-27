// Web Audio API Retro 8-bit sound and chiptune music synthesizer

type MusicMode = 'NORMAL' | 'CRISIS';

class RetroSoundSystem {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;
  public musicEnabled: boolean = true;
  private currentMode: MusicMode = 'NORMAL';

  // Volume state (normalized 0 to 1)
  public masterVolume: number = 0.8;
  public sfxVolume: number = 0.8;
  public musicVolume: number = 0.7;

  // Audio Nodes
  private masterGainNode: GainNode | null = null;
  private sfxGainNode: GainNode | null = null;
  private musicGainNode: GainNode | null = null;

  // Music scheduler state
  private musicTimerId: number | null = null;
  private nextNoteTime: number = 0;
  private currentStep: number = 0;
  private isMusicPlaying: boolean = false;

  constructor() {
    // AudioContext will be initialized on first user interaction
  }

  public initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();

        // Master Gain
        this.masterGainNode = this.ctx.createGain();
        this.masterGainNode.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);
        this.masterGainNode.connect(this.ctx.destination);

        // SFX Gain
        this.sfxGainNode = this.ctx.createGain();
        const effectiveSfx = this.enabled ? this.sfxVolume : 0;
        this.sfxGainNode.gain.setValueAtTime(effectiveSfx, this.ctx.currentTime);
        this.sfxGainNode.connect(this.masterGainNode);

        // Music Gain (scaled down for peaceful background balance)
        this.musicGainNode = this.ctx.createGain();
        const effectiveMusic = this.musicEnabled ? this.musicVolume * 0.05 : 0;
        this.musicGainNode.gain.setValueAtTime(effectiveMusic, this.ctx.currentTime);
        this.musicGainNode.connect(this.masterGainNode);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public setMasterVolume(percent: number) {
    this.masterVolume = Math.max(0, Math.min(1, percent / 100));
    if (this.ctx && this.masterGainNode) {
      this.masterGainNode.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);
    }
  }

  public setSfxVolume(percent: number) {
    this.sfxVolume = Math.max(0, Math.min(1, percent / 100));
    if (this.ctx && this.sfxGainNode) {
      const effective = this.enabled ? this.sfxVolume : 0;
      this.sfxGainNode.gain.setValueAtTime(effective, this.ctx.currentTime);
    }
  }

  public setMusicVolume(percent: number) {
    this.musicVolume = Math.max(0, Math.min(1, percent / 100));
    if (this.ctx && this.musicGainNode) {
      const effective = this.musicEnabled ? this.musicVolume * 0.05 : 0;
      this.musicGainNode.gain.setValueAtTime(effective, this.ctx.currentTime);
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (this.ctx && this.sfxGainNode) {
      this.sfxGainNode.gain.setValueAtTime(enabled ? this.sfxVolume : 0, this.ctx.currentTime);
    }
  }

  // Heartbeat / Cell pulse thump
  public playHeartbeat(pitch = 1.0) {
    if (!this.enabled || this.masterVolume <= 0 || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(80 * pitch, now);
      osc.frequency.exponentialRampToValueAtTime(30 * pitch, now + 0.12);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

      osc.connect(gain);
      gain.connect(this.sfxGainNode || this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.13);
    } catch {
      // Audio errors safely ignored
    }
  }

  // Retro click / blip
  public playClick(freq = 440) {
    if (!this.enabled || this.masterVolume <= 0 || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + 0.05);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(this.sfxGainNode || this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch {}
  }

  // Upgrade / Buy coin chime
  public playUpgrade() {
    if (!this.enabled || this.masterVolume <= 0 || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = now + idx * 0.06;

        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.06, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.08);

        osc.connect(gain);
        gain.connect(this.sfxGainNode || this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.09);
      });
    } catch {}
  }

  // Rebirth / Milestone Fanfare
  public playPrestige() {
    if (!this.enabled || this.masterVolume <= 0 || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = now + idx * 0.08;

        osc.type = idx % 2 === 0 ? 'square' : 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.12, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.2);

        osc.connect(gain);
        gain.connect(this.sfxGainNode || this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.22);
      });
    } catch {}
  }

  // Pathogen zap / immune laser
  public playZap() {
    if (!this.enabled || this.masterVolume <= 0 || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.1);

      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      osc.connect(gain);
      gain.connect(this.sfxGainNode || this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.1);
    } catch {}
  }

  // Clinical patient cured chime
  public playCure() {
    if (!this.enabled || this.masterVolume <= 0 || this.sfxVolume <= 0) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      [440, 554.37, 659.25, 880].forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = now + idx * 0.07;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0.08, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.15);

        osc.connect(gain);
        gain.connect(this.sfxGainNode || this.ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.16);
      });
    } catch {}
  }

  // ==========================================
  // RETRO 8-BIT BACKGROUND CHIPTUNE SYSTEM
  // ==========================================

  // Melodic Frequencies (Hz)
  private readonly NOTE_FREQS: Record<string, number> = {
    'C2': 65.41, 'D2': 73.42, 'Eb2': 77.78, 'F2': 87.31, 'G2': 98.00, 'Ab2': 103.83, 'A2': 110.00, 'Bb2': 116.54,
    'C3': 130.81, 'D3': 146.83, 'Eb3': 155.56, 'F3': 174.61, 'G3': 196.00, 'Ab3': 207.65, 'A3': 220.00, 'Bb3': 233.08,
    'C4': 261.63, 'D4': 293.66, 'Eb4': 311.13, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00, 'Ab4': 415.30, 'A4': 440.00, 'Bb4': 466.16, 'B4': 493.88,
    'C5': 523.25, 'D5': 587.33, 'Eb5': 622.25, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99, 'Ab5': 830.61, 'A5': 880.00, 'Bb5': 932.33,
    'REST': 0
  };

  // Normal Peaceful Loop (16 sixteenth notes per bar, 2 bars = 32 steps)
  private readonly NORMAL_LEAD = [
    'C4', 'Eb4', 'G4', 'C5', 'Bb4', 'G4', 'Eb4', 'G4',
    'Ab4', 'C5', 'Eb5', 'Ab4', 'G4', 'Eb4', 'C4', 'Eb4',
    'F4', 'Ab4', 'C5', 'Eb5', 'D5', 'Bb4', 'G4', 'Bb4',
    'G4', 'Bb4', 'D5', 'G5', 'F5', 'D5', 'Bb4', 'D5'
  ];
  private readonly NORMAL_BASS = [
    'C2', 'REST', 'C2', 'REST', 'Ab2', 'REST', 'Ab2', 'REST',
    'F2', 'REST', 'F2', 'REST', 'G2', 'REST', 'G2', 'REST',
    'C2', 'REST', 'C2', 'REST', 'Ab2', 'REST', 'Ab2', 'REST',
    'Bb2', 'REST', 'Bb2', 'REST', 'G2', 'REST', 'G2', 'REST'
  ];

  // Crisis Outbreak Loop (Faster, aggressive minor staccato tension)
  private readonly CRISIS_LEAD = [
    'D4', 'D4', 'F4', 'A4', 'D5', 'C5', 'Bb4', 'A4',
    'G4', 'Bb4', 'D5', 'G5', 'F5', 'E5', 'F5', 'D5',
    'Eb4', 'G4', 'Bb4', 'Eb5', 'D5', 'C5', 'D5', 'Bb4',
    'A4', 'C5', 'E5', 'A5', 'G5', 'E5', 'C#5', 'E5'
  ];
  private readonly CRISIS_BASS = [
    'D2', 'D2', 'REST', 'D2', 'G2', 'G2', 'REST', 'G2',
    'Eb2', 'Eb2', 'REST', 'Eb2', 'A2', 'A2', 'REST', 'A2',
    'D2', 'D2', 'REST', 'D2', 'G2', 'G2', 'REST', 'G2',
    'Bb2', 'Bb2', 'REST', 'Bb2', 'A2', 'A2', 'REST', 'A2'
  ];

  public setMusicMode(mode: MusicMode) {
    if (this.currentMode === mode) return;
    this.currentMode = mode;
    this.currentStep = 0;
  }

  public startMusic() {
    this.initContext();
    if (!this.ctx || !this.musicEnabled) return;
    if (this.isMusicPlaying) return;

    this.isMusicPlaying = true;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.scheduleMusic();
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicTimerId !== null) {
      clearTimeout(this.musicTimerId);
      this.musicTimerId = null;
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (this.ctx && this.musicGainNode) {
      const targetGain = enabled ? this.musicVolume * 0.05 : 0;
      this.musicGainNode.gain.setValueAtTime(targetGain, this.ctx.currentTime);
    }
    if (enabled && !this.isMusicPlaying) {
      this.startMusic();
    } else if (!enabled && this.isMusicPlaying) {
      this.stopMusic();
    }
  }

  private scheduleMusic() {
    if (!this.isMusicPlaying || !this.ctx || !this.musicGainNode) return;

    const tempo = this.currentMode === 'CRISIS' ? 144 : 118;
    const secondsPerBeat = 60 / tempo;
    const sixteenthNoteDuration = secondsPerBeat / 4;

    while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
      this.playChiptuneStep(this.nextNoteTime, sixteenthNoteDuration);
      this.nextNoteTime += sixteenthNoteDuration;
      this.currentStep = (this.currentStep + 1) % 32;
    }

    this.musicTimerId = window.setTimeout(() => this.scheduleMusic(), 40);
  }

  private playChiptuneStep(time: number, duration: number) {
    if (!this.ctx || !this.musicGainNode) return;

    const isCrisis = this.currentMode === 'CRISIS';
    const leadSequence = isCrisis ? this.CRISIS_LEAD : this.NORMAL_LEAD;
    const bassSequence = isCrisis ? this.CRISIS_BASS : this.NORMAL_BASS;

    const leadNote = leadSequence[this.currentStep];
    const bassNote = bassSequence[this.currentStep];

    // Play Lead Chiptune Note
    const leadFreq = this.NOTE_FREQS[leadNote];
    if (leadFreq && leadFreq > 0) {
      try {
        const osc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();

        osc.type = isCrisis ? 'sawtooth' : (this.currentStep % 4 === 0 ? 'square' : 'triangle');
        osc.frequency.setValueAtTime(leadFreq, time);

        // Envelope
        const volume = isCrisis ? 0.035 : 0.03;
        noteGain.gain.setValueAtTime(volume, time);
        noteGain.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.85);

        osc.connect(noteGain);
        noteGain.connect(this.musicGainNode);

        osc.start(time);
        osc.stop(time + duration * 0.9);
      } catch {}
    }

    // Play Bass Chiptune Note
    const bassFreq = this.NOTE_FREQS[bassNote];
    if (bassFreq && bassFreq > 0) {
      try {
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();

        bassOsc.type = isCrisis ? 'sawtooth' : 'triangle';
        bassOsc.frequency.setValueAtTime(bassFreq, time);

        const bassVolume = isCrisis ? 0.04 : 0.035;
        bassGain.gain.setValueAtTime(bassVolume, time);
        bassGain.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.9);

        bassOsc.connect(bassGain);
        bassGain.connect(this.musicGainNode);

        bassOsc.start(time);
        bassOsc.stop(time + duration * 0.95);
      } catch {}
    }
  }
}

export const sound = new RetroSoundSystem();
