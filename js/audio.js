// =============================================================================
// Monster Emerald - Web Audio Synthesizer (Chiptune BGM & Retro Sound FX)
// Zero external assets required - 100% synthesized authentic GBA sound
// =============================================================================

class SoundEngine {
    constructor() {
        this.ctx = null;
        this.bgmGain = null;
        this.sfxGain = null;
        this.masterGain = null;
        this.currentTrack = null;
        this.currentTrackName = null;
        this.isMuted = false;
        this.tempo = 120;
        this.timer = null;
        this.step = 0;
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        this.bgmGain = this.ctx.createGain();
        this.bgmGain.gain.setValueAtTime(0.4, this.ctx.currentTime);
        this.bgmGain.connect(this.masterGain);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.setValueAtTime(0.6, this.ctx.currentTime);
        this.sfxGain.connect(this.masterGain);

        // Pre-allocate a 1-second white noise buffer for high performance & zero garbage collection
        this.cachedNoiseBuffer = null;
        this.initNoiseBuffer();

        this.initialized = true;
    }

    initNoiseBuffer() {
        if (!this.ctx || this.cachedNoiseBuffer) return;
        try {
            const sampleRate = this.ctx.sampleRate || 44100;
            const buffer = this.ctx.createBuffer(1, sampleRate, sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < sampleRate; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            this.cachedNoiseBuffer = buffer;
        } catch (e) {
            console.warn('Could not pre-allocate noise buffer:', e);
        }
    }

    ensureContext() {
        if (!this.initialized) this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleMute() {
        this.ensureContext();
        this.isMuted = !this.isMuted;
        if (this.masterGain && this.ctx) {
            try {
                this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
                this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.7, this.ctx.currentTime);
            } catch (e) {
                this.masterGain.gain.value = this.isMuted ? 0 : 0.7;
            }
        }
        return this.isMuted;
    }

    // Helper: Play a tone with robust monotonically safe ADSR envelope
    playTone(freq, duration, type = 'square', gainNode = this.sfxGain, attack = 0.01, decay = 0.05, sustain = 0.5, release = 0.05) {
        if (!this.initialized || this.isMuted || freq <= 0) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        // Ensure non-decreasing time intervals to prevent WebAudio timeline exceptions and pops
        const a = Math.min(attack, duration * 0.25);
        const d = Math.min(decay, duration * 0.25);
        const r = Math.min(release, duration * 0.25);

        const t0 = now;
        const t1 = now + a;
        const t2 = t1 + d;
        const t3 = Math.max(t2, now + duration - r);
        const t4 = now + duration;

        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(1.0, t1);
        env.gain.linearRampToValueAtTime(sustain, t2);
        if (t3 > t2) {
            env.gain.setValueAtTime(sustain, t3);
        }
        env.gain.linearRampToValueAtTime(0.0001, t4);

        osc.connect(env);
        env.connect(gainNode || this.sfxGain);

        osc.start(t0);
        osc.stop(t4 + 0.02);
    }

    // Helper: Play white noise (for drums, tackles, rustle) using cached buffer
    playNoise(duration, type = 'hit', gainLevel = 0.5) {
        if (!this.initialized || this.isMuted) return;
        if (!this.cachedNoiseBuffer) this.initNoiseBuffer();
        if (!this.cachedNoiseBuffer) return;

        const now = this.ctx.currentTime;
        const noise = this.ctx.createBufferSource();
        noise.buffer = this.cachedNoiseBuffer;
        noise.loop = true;

        const filter = this.ctx.createBiquadFilter();
        if (type === 'hit') {
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(900, now);
            filter.frequency.exponentialRampToValueAtTime(80, now + duration);
        } else if (type === 'snare') {
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(1200, now);
        } else {
            filter.type = 'highpass';
            filter.frequency.setValueAtTime(1500, now);
        }

        const env = this.ctx.createGain();
        env.gain.setValueAtTime(gainLevel, now);
        env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        noise.connect(filter);
        filter.connect(env);
        env.connect(this.sfxGain);

        noise.start(now);
        noise.stop(now + duration);
    }

    // --- SOUND EFFECTS ---
    playSelect() {
        this.ensureContext();
        this.playTone(880, 0.05, 'square', this.sfxGain, 0.005, 0.015, 0.4, 0.015);
    }

    playConfirm() {
        this.ensureContext();
        this.playTone(659.25, 0.06, 'triangle');
        setTimeout(() => this.playTone(987.77, 0.08, 'triangle'), 50);
    }

    playCancel() {
        this.ensureContext();
        this.playTone(587.33, 0.05, 'square');
        setTimeout(() => this.playTone(392.00, 0.08, 'square'), 40);
    }

    playBump() {
        // Debounce to at most once every 350ms to prevent audio thread starvation
        const now = Date.now();
        if (this._lastBumpTime && (now - this._lastBumpTime < 350)) return;
        this._lastBumpTime = now;

        this.ensureContext();
        // Clean authentic low thud
        this.playTone(115, 0.05, 'triangle', this.sfxGain, 0.005, 0.02, 0.3, 0.02);
    }

    playExclamation() {
        this.ensureContext();
        // High alert chirps for "!"
        this.playTone(1318.5, 0.08, 'sawtooth');
        setTimeout(() => this.playTone(1567.98, 0.12, 'sawtooth'), 60);
    }

    playGrassRustle() {
        this.ensureContext();
        this.playNoise(0.08, 'rustle', 0.15);
    }

    playEncounter() {
        this.ensureContext();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.3);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.6);

        env.gain.setValueAtTime(0.5, now);
        env.gain.linearRampToValueAtTime(0.01, now + 0.7);

        osc.connect(env);
        env.connect(this.sfxGain);

        osc.start(now);
        osc.stop(now + 0.7);
    }

    playHit(superEffective = false) {
        this.ensureContext();
        if (superEffective) {
            this.playNoise(0.25, 'hit', 0.8);
            this.playTone(150, 0.2, 'sawtooth');
            setTimeout(() => this.playTone(90, 0.15, 'triangle'), 60);
        } else {
            this.playNoise(0.12, 'hit', 0.5);
            this.playTone(200, 0.1, 'square');
        }
    }

    playNotVeryEffectiveHit() {
        this.ensureContext();
        this.playNoise(0.07, 'hit', 0.3);
        this.playTone(300, 0.06, 'triangle');
    }

    playBallThrow() {
        this.ensureContext();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(900, now + 0.18);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.35);
        env.gain.setValueAtTime(0.4, now);
        env.gain.linearRampToValueAtTime(0.001, now + 0.35);
        osc.connect(env);
        env.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.35);
    }

    playBallBounce() {
        this.ensureContext();
        this.playTone(520, 0.04, 'triangle');
        this.playNoise(0.03, 'hit', 0.2);
    }

    playBallWiggle() {
        this.ensureContext();
        this.playTone(660, 0.08, 'sine');
        setTimeout(() => this.playTone(740, 0.08, 'sine'), 80);
    }

    playBallClick() {
        this.ensureContext();
        // Star caught chime
        this.playTone(784, 0.1, 'triangle');
        setTimeout(() => this.playTone(988, 0.12, 'triangle'), 90);
        setTimeout(() => this.playTone(1174, 0.15, 'triangle'), 190);
        setTimeout(() => this.playTone(1568, 0.3, 'sine'), 300);
    }

    playFaint() {
        this.ensureContext();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.6);
        env.gain.setValueAtTime(0.5, now);
        env.gain.linearRampToValueAtTime(0.001, now + 0.65);
        osc.connect(env);
        env.connect(this.sfxGain);
        osc.start(now);
        osc.stop(now + 0.65);
    }

    playCry(speciesName) {
        try {
            this.ensureContext();
            if (!this.ctx || this.isMuted) return;
            // Generate distinct procedural cry frequency and timbre
            let seed = 0;
            for (let i = 0; i < speciesName.length; i++) {
                seed = (seed * 31 + speciesName.charCodeAt(i)) % 1000;
            }

            const baseFreq = 220 + (seed % 400);
            const duration = 0.28 + (seed % 10) * 0.02;
            const now = this.ctx.currentTime;

            const osc = this.ctx.createOscillator();
            const mod = this.ctx.createOscillator();
            const modGain = this.ctx.createGain();
            const env = this.ctx.createGain();

            osc.type = (seed % 2 === 0) ? 'sawtooth' : 'square';
            mod.type = 'sine';
            mod.frequency.setValueAtTime(25 + (seed % 40), now);
            modGain.gain.setValueAtTime(80 + (seed % 60), now);

            mod.connect(modGain);
            modGain.connect(osc.frequency);

            osc.frequency.setValueAtTime(baseFreq, now);
            osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.4, now + duration * 0.4);
            osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.8, now + duration);

            env.gain.setValueAtTime(0.001, now);
            env.gain.linearRampToValueAtTime(0.35, now + 0.04);
            env.gain.linearRampToValueAtTime(0.001, now + duration);

            osc.connect(env);
            env.connect(this.sfxGain);

            mod.start(now);
            osc.start(now);
            mod.stop(now + duration + 0.02);
            osc.stop(now + duration + 0.02);
        } catch (e) {
            console.warn('playCry skipped:', e);
        }
    }

    playHealJingle() {
        this.ensureContext();
        const notes = [659.25, 659.25, 659.25, 523.25, 659.25, 783.99];
        const times = [0, 160, 320, 480, 640, 800];
        notes.forEach((freq, i) => {
            setTimeout(() => {
                this.playTone(freq, 0.15, 'triangle', this.sfxGain, 0.01, 0.04, 0.6, 0.04);
            }, times[i]);
        });
    }

    playLevelUp() {
        this.ensureContext();
        const notes = [523.25, 659.25, 783.99, 1046.50, 880, 1046.50];
        const delays = [0, 100, 200, 300, 450, 600];
        delays.forEach((delay, idx) => {
            setTimeout(() => {
                this.playTone(notes[idx], 0.2, 'square');
            }, delay);
        });
    }

    // --- BGM TRACKS ---
    stopMusic() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        this.currentTrackName = null;
    }

    playMusic(trackName) {
        this.ensureContext();
        if (this.currentTrackName === trackName) return;
        this.stopMusic();
        this.currentTrackName = trackName;
        this.step = 0;

        // Music note definitions (Hz)
        const C2 = 65.41, D2 = 73.42, E2 = 82.41, F2 = 87.31, G2 = 98.00, A2 = 110.00, B2 = 123.47;
        const C3 = 130.81, D3 = 146.83, E3 = 164.81, F3 = 174.61, G3 = 196.00, A3 = 220.00, B3 = 246.94;
        const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23, G4 = 392.00, A4 = 440.00, B4 = 493.88;
        const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99, A5 = 880.00, B5 = 987.77;
        const C6 = 1046.50, D6 = 1174.66, E6 = 1318.51, F6 = 1396.91, G6 = 1567.98, A6 = 1760.00, B6 = 1975.53;
        const R = 0;

        let pattern = [];
        let speedMs = 150;

        if (trackName === 'littleroot') {
            speedMs = 160;
            // Warm, peaceful Littleroot Town theme
            pattern = [
                // [lead, bass, drums]
                [E5, C4, 'kick'], [G5, E4, null], [C5, G3, null], [D5, G3, 'snare'],
                [E5, C4, null], [F5, A3, null], [E5, G3, 'kick'], [D5, G3, null],
                [C5, F3, 'kick'], [E5, A3, null], [D5, G3, null], [B4, G3, 'snare'],
                [C5, C4, null], [R, C3, null], [C5, E4, 'kick'], [R, G3, null],

                [G5, C4, 'kick'], [A5, F3, null], [G5, E4, null], [F5, D4, 'snare'],
                [E5, C4, null], [D5, G3, null], [C5, C4, 'kick'], [D5, G3, null],
                [E5, F3, 'kick'], [G5, C4, null], [F5, D4, null], [D5, G3, 'snare'],
                [C5, C4, null], [R, G3, null], [C5, C4, 'kick'], [R, C3, null]
            ];
        } else if (trackName === 'route101') {
            speedMs = 135;
            // Energetic, upbeat Hoenn adventure theme
            pattern = [
                [C5, C3, 'kick'], [D5, G3, null], [E5, C4, 'snare'], [G5, G3, null],
                [A5, F3, 'kick'], [G5, C4, null], [E5, G3, 'snare'], [C5, G3, null],
                [D5, G3, 'kick'], [E5, B3, null], [D5, G3, 'snare'], [B4, D4, null],
                [C5, C3, 'kick'], [E5, G3, null], [G5, C4, 'snare'], [R, G3, null],

                [A5, F3, 'kick'], [B5, A3, null], [C6, F4, 'snare'], [B5, A3, null],
                [A5, F3, 'kick'], [G5, C4, null], [E5, G3, 'snare'], [C5, E4, null],
                [D5, G3, 'kick'], [E5, D4, null], [F5, G3, 'snare'], [D5, B3, null],
                [C5, C4, 'kick'], [G4, G3, null], [C5, C3, 'snare'], [R, R, null]
            ];
        } else if (trackName === 'wild_battle') {
            speedMs = 115;
            // Fast, driving Emerald Wild Battle theme
            pattern = [
                [E5, E3, 'kick'], [G5, E3, null], [B5, G3, 'snare'], [A5, E3, null],
                [G5, E3, 'kick'], [E5, B3, null], [F5, F3, 'snare'], [D5, B3, null],
                [E5, E3, 'kick'], [B5, G3, null], [A5, E3, 'snare'], [G5, B3, null],
                [D6, D3, 'kick'], [C6, A3, null], [B5, G3, 'snare'], [A5, F3, null],

                [G5, G3, 'kick'], [A5, G3, null], [B5, D4, 'snare'], [G5, G3, null],
                [F5, F3, 'kick'], [G5, F3, null], [A5, C4, 'snare'], [F5, F3, null],
                [E5, E3, 'kick'], [F5, E3, null], [G5, B3, 'snare'], [E5, E3, null],
                [D5, D3, 'kick'], [E5, D3, null], [F5, A3, 'snare'], [D5, F3, null]
            ];
        } else if (trackName === 'trainer_battle') {
            speedMs = 105;
            // Tense, dramatic Trainer Battle theme
            pattern = [
                [A4, A2, 'kick'], [C5, A2, null], [E5, A3, 'snare'], [A5, A2, null],
                [G5, G2, 'kick'], [E5, G2, null], [D5, G3, 'snare'], [C5, G2, null],
                [D5, D3, 'kick'], [F5, D3, null], [A5, D4, 'snare'], [D6, D3, null],
                [C6, C3, 'kick'], [A5, C3, null], [G5, C4, 'snare'], [E5, C3, null],

                [F5, F2, 'kick'], [A5, F2, null], [C6, F3, 'snare'], [A5, F2, null],
                [E5, E2, 'kick'], [G5, E2, null], [B5, E3, 'snare'], [G5, E2, null],
                [D5, D2, 'kick'], [F5, D2, null], [A5, D3, 'snare'], [F5, D2, null],
                [E5, E3, 'kick'], [B4, E3, null], [E5, E2, 'snare'], [R, R, null]
            ];
        } else if (trackName === 'victory') {
            speedMs = 125;
            pattern = [
                [C5, C4, 'kick'], [E5, G4, null], [G5, C4, 'snare'], [C6, E4, null],
                [R, C4, 'kick'], [C6, G4, null], [C6, C4, 'snare'], [C6, G4, null],
                [A5, F4, 'kick'], [C6, A4, null], [F6, F4, 'snare'], [R, C4, null],
                [G5, E4, 'kick'], [B5, G4, null], [D6, G4, 'snare'], [G6, C4, null]
            ];
        } else if (trackName === 'evolution') {
            speedMs = 140;
            pattern = [
                [C5, C3, 'kick'], [D5, G3, null], [E5, C4, 'snare'], [G5, E4, null],
                [A5, F3, 'kick'], [G5, C4, null], [E5, G3, 'snare'], [G5, C4, null],
                [C6, C4, 'kick'], [B5, G3, null], [A5, F3, 'snare'], [G5, E3, null],
                [A5, F3, 'kick'], [B5, G3, null], [C6, C4, 'snare'], [R, R, null]
            ];
        }

        if (pattern.length === 0) return;

        this.timer = setInterval(() => {
            if (this.isMuted || !this.ctx) return;
            const noteData = pattern[this.step % pattern.length];
            const [lead, bass, drum] = noteData;

            if (lead && lead > 0) {
                this.playTone(lead, (speedMs / 1000) * 0.9, 'square', this.bgmGain, 0.01, 0.04, 0.6, 0.03);
            }
            if (bass && bass > 0) {
                this.playTone(bass, (speedMs / 1000) * 0.85, 'triangle', this.bgmGain, 0.01, 0.05, 0.7, 0.02);
            }
            if (drum === 'kick') {
                this.playTone(80, 0.05, 'triangle', this.bgmGain);
                this.playNoise(0.04, 'hit', 0.25);
            } else if (drum === 'snare') {
                this.playNoise(0.05, 'snare', 0.2);
            }

            this.step++;
        }, speedMs);
    }
}

export const sound = new SoundEngine();
if (typeof window !== 'undefined') {
    window.sound = sound;
}
