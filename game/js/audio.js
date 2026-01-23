/**
 * AUDIO SYSTEM
 * Handles Mellotron-style audio synthesis using Web Audio API
 * Can be extended to use real samples when available
 */

const Audio = {
    context: null,
    masterGain: null,
    reverbNode: null,
    activeNotes: new Map(),
    initialized: false,

    // Audio configuration
    config: {
        masterVolume: 0.5,
        attackTime: 0.05,
        decayTime: 0.1,
        sustainLevel: 0.7,
        releaseTime: 0.8,
        reverbMix: 0.3,
        tapeWobble: true,
        wobbleDepth: 0.003,
        wobbleSpeed: 4,
    },

    // Instrument presets that mimic Mellotron sounds
    instruments: {
        strings: {
            type: 'sawtooth',
            filterFreq: 2000,
            filterQ: 1,
            gain: 0.4,
            vibrato: 0.002,
            vibratoSpeed: 5,
        },
        choir: {
            type: 'sine',
            filterFreq: 1500,
            filterQ: 2,
            gain: 0.5,
            vibrato: 0.004,
            vibratoSpeed: 6,
            harmonics: [1, 0.5, 0.25],
        },
        flute: {
            type: 'sine',
            filterFreq: 4000,
            filterQ: 0.5,
            gain: 0.4,
            vibrato: 0.003,
            vibratoSpeed: 5,
        },
        brass: {
            type: 'sawtooth',
            filterFreq: 1200,
            filterQ: 3,
            gain: 0.35,
            vibrato: 0.001,
            vibratoSpeed: 4,
        },
        organ: {
            type: 'square',
            filterFreq: 3000,
            filterQ: 1,
            gain: 0.3,
            vibrato: 0,
            vibratoSpeed: 0,
            harmonics: [1, 0.8, 0.6, 0.4],
        }
    },

    // Map concepts to instruments
    conceptInstruments: {
        // Human Nature - Strings
        nature: 'strings', fear: 'brass', reason: 'flute', passion: 'strings',
        virtue: 'choir', vice: 'brass', self: 'strings', other: 'choir',
        society: 'choir', individual: 'strings', freedom: 'flute', constraint: 'brass',
        // Government - Brass/Organ
        state: 'organ', anarchy: 'brass', democracy: 'choir', monarchy: 'brass',
        republic: 'organ', tyranny: 'brass', law: 'organ', justice: 'strings',
        power: 'brass', authority: 'organ', consent: 'choir', force: 'brass',
        // Rights - Choir/Flute
        property: 'organ', liberty: 'flute', equality: 'choir', security: 'brass',
        expression: 'flute', assembly: 'choir',
    },

    /**
     * Initialize the audio system
     */
    async init() {
        if (this.initialized) return true;

        try {
            this.context = new (window.AudioContext || window.webkitAudioContext)();

            // Create master gain
            this.masterGain = this.context.createGain();
            this.masterGain.gain.value = this.config.masterVolume;

            // Create reverb
            await this.createReverb();

            // Connect nodes
            this.masterGain.connect(this.context.destination);

            this.initialized = true;
            console.log('Audio system initialized');

            return true;
        } catch (error) {
            console.error('Failed to initialize audio:', error);
            return false;
        }
    },

    /**
     * Create a simple convolution reverb
     */
    async createReverb() {
        const sampleRate = this.context.sampleRate;
        const length = sampleRate * 2; // 2 second reverb
        const impulse = this.context.createBuffer(2, length, sampleRate);

        for (let channel = 0; channel < 2; channel++) {
            const channelData = impulse.getChannelData(channel);
            for (let i = 0; i < length; i++) {
                // Exponential decay with some randomness
                channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
            }
        }

        this.reverbNode = this.context.createConvolver();
        this.reverbNode.buffer = impulse;

        // Reverb mix
        const dryGain = this.context.createGain();
        const wetGain = this.context.createGain();
        dryGain.gain.value = 1 - this.config.reverbMix;
        wetGain.gain.value = this.config.reverbMix;

        this.reverbMixer = { dry: dryGain, wet: wetGain };

        dryGain.connect(this.masterGain);
        this.reverbNode.connect(wetGain);
        wetGain.connect(this.masterGain);
    },

    /**
     * Resume audio context (required after user interaction)
     */
    async resume() {
        if (this.context && this.context.state === 'suspended') {
            await this.context.resume();
        }
    },

    /**
     * Convert MIDI note to frequency
     */
    midiToFreq(midi) {
        return 440 * Math.pow(2, (midi - 69) / 12);
    },

    /**
     * Play a note
     */
    playNote(midiNote, concept = 'strings') {
        if (!this.initialized) {
            this.init().then(() => this.playNote(midiNote, concept));
            return;
        }

        this.resume();

        // Stop if already playing
        if (this.activeNotes.has(midiNote)) {
            this.stopNote(midiNote);
        }

        const instrumentName = this.conceptInstruments[concept] || 'strings';
        const instrument = this.instruments[instrumentName];
        const freq = this.midiToFreq(midiNote);
        const now = this.context.currentTime;

        // Create oscillator(s)
        const oscillators = [];
        const gainNodes = [];

        // Main oscillator
        const osc = this.context.createOscillator();
        osc.type = instrument.type;
        osc.frequency.value = freq;
        oscillators.push(osc);

        // Add harmonics if defined
        if (instrument.harmonics) {
            instrument.harmonics.forEach((gain, i) => {
                if (i === 0) return; // Skip fundamental
                const harmOsc = this.context.createOscillator();
                harmOsc.type = instrument.type;
                harmOsc.frequency.value = freq * (i + 1);
                const harmGain = this.context.createGain();
                harmGain.gain.value = gain * instrument.gain;
                harmOsc.connect(harmGain);
                oscillators.push(harmOsc);
                gainNodes.push(harmGain);
            });
        }

        // Create filter (lowpass for that tape sound)
        const filter = this.context.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = instrument.filterFreq;
        filter.Q.value = instrument.filterQ;

        // Create envelope
        const envelope = this.context.createGain();
        envelope.gain.value = 0;

        // ADSR envelope
        envelope.gain.setValueAtTime(0, now);
        envelope.gain.linearRampToValueAtTime(instrument.gain, now + this.config.attackTime);
        envelope.gain.linearRampToValueAtTime(
            instrument.gain * this.config.sustainLevel,
            now + this.config.attackTime + this.config.decayTime
        );

        // Track LFO separately (it starts immediately)
        let lfo = null;

        // Add vibrato/tape wobble
        if (instrument.vibrato > 0 || this.config.tapeWobble) {
            lfo = this.context.createOscillator();
            const lfoGain = this.context.createGain();

            lfo.type = 'sine';
            lfo.frequency.value = instrument.vibratoSpeed || this.config.wobbleSpeed;
            lfoGain.gain.value = freq * (instrument.vibrato + (this.config.tapeWobble ? this.config.wobbleDepth : 0));

            lfo.connect(lfoGain);
            lfoGain.connect(osc.frequency);
            lfo.start(now);
        }

        // Connect: oscillators -> filter -> envelope -> reverb mixer
        osc.connect(filter);
        gainNodes.forEach(g => g.connect(filter));
        filter.connect(envelope);

        // Connect to both dry and wet (reverb) paths
        envelope.connect(this.reverbMixer.dry);
        envelope.connect(this.reverbNode);

        // Start main oscillators (not LFO, it's already started)
        oscillators.forEach(o => o.start(now));

        // Add LFO to oscillators array for cleanup later
        if (lfo) oscillators.push(lfo);

        // Store reference
        this.activeNotes.set(midiNote, {
            oscillators,
            envelope,
            filter,
            gainNodes,
            startTime: now,
        });
    },

    /**
     * Stop a note
     */
    stopNote(midiNote) {
        const note = this.activeNotes.get(midiNote);
        if (!note) return;

        const now = this.context.currentTime;

        // Release envelope
        note.envelope.gain.cancelScheduledValues(now);
        note.envelope.gain.setValueAtTime(note.envelope.gain.value, now);
        note.envelope.gain.linearRampToValueAtTime(0, now + this.config.releaseTime);

        // Stop oscillators after release
        setTimeout(() => {
            note.oscillators.forEach(osc => {
                try {
                    osc.stop();
                    osc.disconnect();
                } catch (e) {
                    // Already stopped
                }
            });
            note.envelope.disconnect();
            note.filter.disconnect();
        }, this.config.releaseTime * 1000 + 100);

        this.activeNotes.delete(midiNote);
    },

    /**
     * Play a sound effect
     */
    playSFX(type) {
        if (!this.initialized) return;

        this.resume();
        const now = this.context.currentTime;

        switch (type) {
            case 'ghost-appear':
                this.playGhostAppear();
                break;
            case 'ghost-dismiss':
                this.playGhostDismiss();
                break;
            case 'harmony-chime':
                this.playHarmonyChime();
                break;
            case 'dissonance':
                this.playDissonance();
                break;
            case 'page-turn':
                this.playPageTurn();
                break;
            case 'key-click':
                this.playKeyClick();
                break;
        }
    },

    /**
     * Ghost appear sound - ethereal ascending
     */
    playGhostAppear() {
        const now = this.context.currentTime;

        for (let i = 0; i < 3; i++) {
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(200 + i * 100, now);
            osc.frequency.exponentialRampToValueAtTime(400 + i * 150, now + 0.8);

            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.15, now + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 1);

            osc.connect(gain);
            gain.connect(this.reverbNode);

            osc.start(now + i * 0.1);
            osc.stop(now + 1.2);
        }
    },

    /**
     * Ghost dismiss sound - descending fade
     */
    playGhostDismiss() {
        const now = this.context.currentTime;
        const osc = this.context.createOscillator();
        const gain = this.context.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.8);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

        osc.connect(gain);
        gain.connect(this.reverbNode);

        osc.start(now);
        osc.stop(now + 1);
    },

    /**
     * Harmony chime - pleasant resolution
     */
    playHarmonyChime() {
        const now = this.context.currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6

        notes.forEach((freq, i) => {
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();

            osc.type = 'sine';
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0, now + i * 0.05);
            gain.gain.linearRampToValueAtTime(0.15, now + i * 0.05 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 1.5);

            osc.connect(gain);
            gain.connect(this.reverbNode);

            osc.start(now + i * 0.05);
            osc.stop(now + 2);
        });
    },

    /**
     * Dissonance sound - harsh cluster
     */
    playDissonance() {
        const now = this.context.currentTime;
        const notes = [200, 213, 226, 240]; // Dissonant cluster

        notes.forEach((freq, i) => {
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();

            osc.type = 'sawtooth';
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

            osc.connect(gain);
            gain.connect(this.masterGain);

            osc.start(now);
            osc.stop(now + 0.5);
        });
    },

    /**
     * Page turn - noise burst
     */
    playPageTurn() {
        const now = this.context.currentTime;
        const bufferSize = this.context.sampleRate * 0.15;
        const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }

        const source = this.context.createBufferSource();
        source.buffer = buffer;

        const filter = this.context.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 2000;

        const gain = this.context.createGain();
        gain.gain.value = 0.1;

        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        source.start(now);
    },

    /**
     * Key click - short percussive
     */
    playKeyClick() {
        const now = this.context.currentTime;
        const osc = this.context.createOscillator();
        const gain = this.context.createGain();

        osc.type = 'square';
        osc.frequency.value = 1000;

        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 0.03);
    },

    /**
     * Set master volume
     */
    setVolume(value) {
        if (this.masterGain) {
            this.masterGain.gain.value = Math.max(0, Math.min(1, value));
        }
    },

    /**
     * Stop all sounds
     */
    stopAll() {
        this.activeNotes.forEach((note, midiNote) => {
            this.stopNote(midiNote);
        });
    }
};
