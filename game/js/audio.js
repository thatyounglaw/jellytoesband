/**
 * AUDIO ENGINE
 * Mellotron-style synthesis via the Web Audio API. Each held note gets
 * tape character (wobble LFO + slight random detune) that the concord
 * moment can still and retune — the held chord audibly resolves.
 */

const AudioEngine = {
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
        tapeDetuneCents: 7,   // each note starts this far off true (tape drift)
        concordRampTime: 1.2, // seconds for the chord to come into tune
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

    // Note letter -> semitone value (for chord-tuned chimes)
    noteValues: { 'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11 },

    // Each philosopher's melodic signature — a short phrase in their own
    // instrument, rooted on their own note, played softly under their
    // spoken lines. Steps are semitones above the root.
    motifs: {
        hobbes:    { root: 'C', octave: 3, steps: [0, 0, 3, 0],    dur: 0.24, gap: 0.09, gain: 0.055 }, // a fist on the table
        locke:     { root: 'D', octave: 4, steps: [0, 2, 4, 7],    dur: 0.20, gap: 0.06, gain: 0.05 },  // reason, ascending politely
        rousseau:  { root: 'E', octave: 4, steps: [4, 2, 0, 2, 4], dur: 0.18, gap: 0.04, gain: 0.05 },  // a pastoral turn
        voltaire:  { root: 'F', octave: 5, steps: [7, 9, 7, 12],   dur: 0.09, gap: 0.03, gain: 0.045 }, // quicksilver
        mill:      { root: 'G', octave: 4, steps: [0, 4, 5, 4],    dur: 0.22, gap: 0.07, gain: 0.05 },  // weighing both pans
        marx:      { root: 'A', octave: 3, steps: [0, 3, 5, 7],    dur: 0.19, gap: 0.04, gain: 0.055 }, // the march upward
        nietzsche: { root: 'B', octave: 4, steps: [0, 6, 12, 11],  dur: 0.16, gap: 0.05, gain: 0.05 },  // a leap across the tritone
        arendt:    { root: 'D', octave: 4, steps: [0, 7, 12],      dur: 0.42, gap: 0.14, gain: 0.05 },  // open fifths, very still
    },

    // Which instrument voices each motif (mirrors GameData but kept local
    // so the audio engine has no data dependency)
    motifInstruments: {
        hobbes: 'brass', locke: 'strings', rousseau: 'choir', voltaire: 'flute',
        mill: 'strings', marx: 'brass', nietzsche: 'organ', arendt: 'choir',
    },

    /**
     * Play a philosopher's signature phrase quietly (under their dialogue)
     */
    playMotif(philosopherId) {
        if (!this.initialized) return;
        const motif = this.motifs[philosopherId];
        if (!motif) return;

        const instrument = this.instruments[this.motifInstruments[philosopherId]] || this.instruments.strings;
        const rootMidi = 12 * (motif.octave + 1) + this.noteValues[motif.root];
        let t = this.context.currentTime + 0.15;

        motif.steps.forEach(step => {
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();
            const filter = this.context.createBiquadFilter();

            osc.type = instrument.type;
            osc.frequency.value = this.midiToFreq(rootMidi + step);
            filter.type = 'lowpass';
            filter.frequency.value = Math.min(instrument.filterFreq, 2400);
            filter.Q.value = 0.7;

            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(motif.gain, t + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.001, t + motif.dur + 0.25);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.reverbNode);

            osc.start(t);
            osc.stop(t + motif.dur + 0.4);
            t += motif.dur + motif.gap;
        });
    },

    // ----- Room tone: the tape machine's quiet hiss ------------------

    hissSource: null,
    hissGain: null,

    startRoomTone() {
        if (!this.initialized || this.hissSource) return;

        const seconds = 3;
        const buffer = this.context.createBuffer(1, this.context.sampleRate * seconds, this.context.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
            data[i] = (Math.random() * 2 - 1);
        }

        const source = this.context.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = this.context.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 6000;
        filter.Q.value = 0.4;

        const gain = this.context.createGain();
        gain.gain.value = 0;
        gain.gain.setTargetAtTime(0.006, this.context.currentTime, 2);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        source.start();

        this.hissSource = source;
        this.hissGain = gain;
    },

    stopRoomTone() {
        if (!this.hissSource) return;
        const src = this.hissSource;
        this.hissGain.gain.setTargetAtTime(0, this.context.currentTime, 0.5);
        setTimeout(() => { try { src.stop(); src.disconnect(); } catch (e) { /* gone */ } }, 2000);
        this.hissSource = null;
        this.hissGain = null;
    },

    /**
     * The ghost chord: the machine playing itself while no one touches it.
     * Soft, slow, arpeggiated — never enters activeNotes.
     */
    playGhostChord(midiNotes) {
        if (!this.initialized) return;
        let t = this.context.currentTime + 0.1;

        midiNotes.forEach(midi => {
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();
            const filter = this.context.createBiquadFilter();

            osc.type = 'sine';
            osc.frequency.value = this.midiToFreq(midi);
            osc.detune.value = (Math.random() * 2 - 1) * 10; // dustier than a played note
            filter.type = 'lowpass';
            filter.frequency.value = 1200;

            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.05, t + 0.8);
            gain.gain.setValueAtTime(0.05, t + 2.2);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 4.5);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.reverbNode);

            osc.start(t);
            osc.stop(t + 5);
            t += 0.55;
        });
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
     * Play a note with the given instrument preset
     */
    playNote(midiNote, instrumentName = 'strings') {
        if (!this.initialized) {
            this.init().then(() => this.playNote(midiNote, instrumentName));
            return;
        }

        this.resume();

        // Any new press wakes the tapes back up after a concord stilled them
        this.restoreWobble();

        // Stop if already playing
        if (this.activeNotes.has(midiNote)) {
            this.stopNote(midiNote);
        }

        const instrument = this.instruments[instrumentName] || this.instruments.strings;
        const freq = this.midiToFreq(midiNote);
        const now = this.context.currentTime;

        // Tape drift: every note starts slightly off true pitch. The concord
        // moment glides this back to zero — the chord literally comes into tune.
        const detune = (Math.random() * 2 - 1) * this.config.tapeDetuneCents;

        // Create oscillator(s)
        const oscillators = [];
        const gainNodes = [];

        // Main oscillator
        const osc = this.context.createOscillator();
        osc.type = instrument.type;
        osc.frequency.value = freq;
        osc.detune.value = detune;
        oscillators.push(osc);

        // Add harmonics if defined
        if (instrument.harmonics) {
            instrument.harmonics.forEach((gain, i) => {
                if (i === 0) return; // Skip fundamental
                const harmOsc = this.context.createOscillator();
                harmOsc.type = instrument.type;
                harmOsc.frequency.value = freq * (i + 1);
                harmOsc.detune.value = detune;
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

        // Tape wobble / vibrato LFO (kept addressable for the concord ramp)
        let lfo = null;
        let lfoGain = null;
        let baseWobble = 0;

        if (instrument.vibrato > 0 || this.config.tapeWobble) {
            lfo = this.context.createOscillator();
            lfoGain = this.context.createGain();

            lfo.type = 'sine';
            lfo.frequency.value = instrument.vibratoSpeed || this.config.wobbleSpeed;
            baseWobble = freq * (instrument.vibrato + (this.config.tapeWobble ? this.config.wobbleDepth : 0));
            lfoGain.gain.value = baseWobble;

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
            toneOscillators: oscillators.filter(o => o !== lfo),
            envelope,
            filter,
            gainNodes,
            lfoGain,
            baseWobble,
            baseFilterFreq: instrument.filterFreq,
            startTime: now,
        });
    },

    /**
     * THE CONCORD — the held chord audibly resolves.
     * Wobble stills, the filter opens, and every note's tape-drift detune
     * glides to zero over ~1.2s, then a chime tuned to the chord itself.
     */
    resolveConcord(heldMidiNotes = [], noteLetters = []) {
        if (!this.initialized) return;
        this.resume();

        const now = this.context.currentTime;
        const rampEnd = now + this.config.concordRampTime;

        this.activeNotes.forEach((note) => {
            // Still the tape
            if (note.lfoGain) {
                note.lfoGain.gain.cancelScheduledValues(now);
                note.lfoGain.gain.setValueAtTime(note.lfoGain.gain.value, now);
                note.lfoGain.gain.linearRampToValueAtTime(0, rampEnd);
            }
            // Come into tune
            (note.toneOscillators || []).forEach(osc => {
                osc.detune.cancelScheduledValues(now);
                osc.detune.setValueAtTime(osc.detune.value, now);
                osc.detune.linearRampToValueAtTime(0, rampEnd);
            });
            // The voice opens
            if (note.filter) {
                const target = Math.min(note.baseFilterFreq * 1.8, 9000);
                note.filter.frequency.cancelScheduledValues(now);
                note.filter.frequency.setValueAtTime(note.filter.frequency.value, now);
                note.filter.frequency.exponentialRampToValueAtTime(target, rampEnd);
            }
        });

        // A chime built from the chord that was actually played
        const freqs = this.chimeFreqsFromLetters(noteLetters);
        this.playChime(freqs, this.config.concordRampTime * 0.7);
    },

    /**
     * After a concord stills the tapes, the next press wakes them again
     */
    restoreWobble() {
        if (!this.initialized) return;
        const now = this.context.currentTime;
        this.activeNotes.forEach((note) => {
            if (note.lfoGain && note.baseWobble > 0) {
                note.lfoGain.gain.cancelScheduledValues(now);
                note.lfoGain.gain.setValueAtTime(note.lfoGain.gain.value, now);
                note.lfoGain.gain.linearRampToValueAtTime(note.baseWobble, now + 0.4);
            }
            if (note.filter && note.baseFilterFreq) {
                note.filter.frequency.cancelScheduledValues(now);
                note.filter.frequency.setValueAtTime(note.filter.frequency.value, now);
                note.filter.frequency.exponentialRampToValueAtTime(note.baseFilterFreq, now + 0.4);
            }
        });
    },

    /**
     * Build chime frequencies from note letters (voiced around C5)
     */
    chimeFreqsFromLetters(noteLetters) {
        const letters = (noteLetters || []).filter(l => this.noteValues[l] !== undefined);
        if (letters.length === 0) {
            return [523.25, 659.25, 783.99, 1046.50]; // C major fallback
        }
        const midis = letters.map(l => 72 + this.noteValues[l]);
        // Crown the chord with the root an octave up
        midis.push(midis[0] + 12);
        return midis.map(m => this.midiToFreq(m));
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
            try { note.lfoGain?.disconnect(); } catch (e) { /* already gone */ }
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
     * Harmony chime - pleasant resolution (C major default)
     */
    playHarmonyChime() {
        this.playChime([523.25, 659.25, 783.99, 1046.50]);
    },

    /**
     * Arpeggiated chime from arbitrary frequencies
     * @param {number[]} freqs - frequencies low to high
     * @param {number} delay - seconds from now before the chime begins
     */
    playChime(freqs, delay = 0) {
        if (!this.initialized) return;
        const start = this.context.currentTime + Math.max(0, delay);

        freqs.forEach((freq, i) => {
            const osc = this.context.createOscillator();
            const gain = this.context.createGain();

            osc.type = 'sine';
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0, start + i * 0.07);
            gain.gain.linearRampToValueAtTime(0.13, start + i * 0.07 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.01, start + 1.8);

            osc.connect(gain);
            gain.connect(this.reverbNode);

            osc.start(start + i * 0.07);
            osc.stop(start + 2.2);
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
