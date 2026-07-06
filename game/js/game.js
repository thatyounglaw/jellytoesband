/**
 * MAIN GAME ENGINE
 * The Mellotron of Lost Voices
 *
 * Orchestrates input, the beat-driven dialogue system, resonance,
 * the codex, and the invited ending. Content lives in syntheses.js
 * (schema v2) and data.js.
 */

const Game = {
    // Game state
    state: {
        screen: 'title', // title, game, ending
        philosophersUnlocked: new Set(),
        // Philosopher resonance - how much you've engaged with each voice
        resonance: {
            hobbes: 0,
            locke: 0,
            rousseau: 0,
            voltaire: 0,
            mill: 0,
            marx: 0,
            nietzsche: 0,
            arendt: 0
        },
        combinationsPlayed: new Set(),
        activeKeys: [],
        keyPressTimeout: null,
        endingAvailable: false,
        hasStarted: false,
        codexOpen: false,
        archiveOpen: false,
        onboardingStage: 0,      // 0 press-a-key, 1 try-a-chord, 2 go-deeper, 3 done
        combosSinceArendt: 0,    // trio/quartet plays without the eighth voice
        hintFadeTimer: null,
        hauntTimer: null,        // the machine plays itself when left alone
        hauntCount: 0,
        arendtKeyPresses: 0,     // solo presses of the eighth key
        isReplay: false,         // archive replays grant no resonance

        // Beat-driven dialogue
        isDialogueActive: false,
        beatQueue: [],
        currentBeat: null,
        beatIndex: 0,
        beatTotal: 0,
        typing: false,
        typingTimer: null,
        typingFull: '',
        inputLockUntil: 0,
    },

    // Configuration
    config: {
        chordDetectionTime: 300,  // ms to wait for additional key presses
        dialogueTypingSpeed: 13,  // ms per character (click to complete)
        concordLockMs: 700,       // input lockout so the payoff can't be skipped
    },

    reducedMotion: false,

    // DOM Elements (cached)
    elements: {},

    /**
     * Initialize the game
     */
    init() {
        this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;

        this.cacheElements();
        this.setupEventListeners();

        Mellotron.init();
        AudioEngine.init();

        this.createDustParticles();
        this.loadState();
        this.showScreen('title');
    },

    /**
     * Cache DOM elements for performance
     */
    cacheElements() {
        this.elements = {
            // Screens
            titleScreen: document.getElementById('title-screen'),
            gameScreen: document.getElementById('game-screen'),
            endingScreen: document.getElementById('ending-screen'),
            loadingScreen: document.getElementById('loading-screen'),

            // Buttons
            startButton: document.getElementById('start-button'),
            playAgainButton: document.getElementById('play-again'),
            returnStageButton: document.getElementById('return-stage'),
            finalChord: document.getElementById('final-chord'),

            // UI Elements
            resonancePanel: document.getElementById('resonance-panel'),
            resonanceBars: document.getElementById('resonance-bars'),
            unlockedCount: document.getElementById('unlocked-count'),
            instructionsHint: document.getElementById('instructions-hint'),
            hintLine: document.getElementById('hint-line'),
            helpButton: document.getElementById('help-button'),
            helpPopover: document.getElementById('help-popover'),

            // Philosopher slots
            philosopherLeft: document.getElementById('philosopher-left'),
            philosopherCenter: document.getElementById('philosopher-center'),
            philosopherRight: document.getElementById('philosopher-right'),

            // Dialogue
            dialogueContainer: document.getElementById('dialogue-container'),
            dialogueBox: document.getElementById('dialogue-box'),
            speakerName: document.getElementById('speaker-name'),
            dialogueText: document.getElementById('dialogue-text'),
            dialogueContinue: document.getElementById('dialogue-continue'),
            beatProgress: document.getElementById('beat-progress'),

            // Codex
            codexButton: document.getElementById('codex-button'),
            codexModal: document.getElementById('codex-modal'),
            codexClose: document.getElementById('codex-close'),
            codexGrid: document.getElementById('codex-grid'),
            codexDetail: document.getElementById('codex-detail'),
            codexDetailContent: document.getElementById('codex-detail-content'),
            codexBack: document.getElementById('codex-back'),

            // Ending
            endingTitle: document.getElementById('ending-title'),
            endingText: document.getElementById('ending-text'),
            endingPhilosophy: document.getElementById('ending-philosophy'),

            // Containers
            dustParticles: document.getElementById('dust-particles'),
        };
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        this.elements.startButton?.addEventListener('click', () => this.startGame());
        this.elements.playAgainButton?.addEventListener('click', () => this.resetGame());
        this.elements.returnStageButton?.addEventListener('click', () => this.showScreen('game'));
        this.elements.finalChord?.addEventListener('click', () => this.triggerEnding());

        // Advance dialogue: button, click anywhere on the box, or keyboard
        this.elements.dialogueContinue?.addEventListener('click', (e) => {
            e.stopPropagation();
            this.advanceDialogue();
        });
        this.elements.dialogueBox?.addEventListener('click', () => this.advanceDialogue());

        // Help popover
        this.elements.helpButton?.addEventListener('click', () => {
            this.elements.helpPopover?.classList.toggle('hidden');
        });

        // Archive
        document.getElementById('archive-button')?.addEventListener('click', () => this.openArchive());
        document.getElementById('archive-close')?.addEventListener('click', () => this.closeArchive());
        document.getElementById('archive-modal')?.addEventListener('click', (e) => {
            if (e.target === document.getElementById('archive-modal')) {
                this.closeArchive();
            }
        });

        // Liner notes (ending screen)
        document.getElementById('liner-notes-button')?.addEventListener('click', () => {
            document.getElementById('liner-notes')?.classList.toggle('hidden');
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (!this.elements.helpPopover?.classList.contains('hidden')) {
                    this.elements.helpPopover.classList.add('hidden');
                } else if (this.state.archiveOpen) {
                    this.closeArchive();
                } else if (this.state.codexOpen) {
                    this.closeCodex();
                } else if (Mellotron.pressedKeys?.size > 0) {
                    Mellotron.releaseAll();
                } else if (this.state.isDialogueActive) {
                    this.hideDialogue();
                } else if (window.parent !== window) {
                    // Nothing open in-game: let the host page close its modal
                    window.parent.postMessage('mellotron:close', '*');
                }
                return;
            }
            if (!this.state.isDialogueActive || this.state.codexOpen) return;
            if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
                e.preventDefault();
                this.advanceDialogue();
            }
        });

        // Lift-all control in the chord strip
        document.getElementById('lift-all-keys')?.addEventListener('click', () => {
            Mellotron.releaseAll();
        });

        // Codex
        this.elements.codexButton?.addEventListener('click', () => this.openCodex());
        this.elements.codexClose?.addEventListener('click', () => this.closeCodex());
        this.elements.codexBack?.addEventListener('click', () => this.showCodexGrid());
        this.elements.codexModal?.addEventListener('click', (e) => {
            if (e.target === this.elements.codexModal) {
                this.closeCodex();
            }
        });
    },

    /**
     * Create floating dust/haze particles
     */
    createDustParticles() {
        const container = this.elements.dustParticles;
        if (!container) return;

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'dust-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (10 + Math.random() * 10) + 's';
            container.appendChild(particle);
        }
    },

    /**
     * Show a screen
     */
    showScreen(screenName) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        const screen = document.getElementById(screenName + '-screen');
        if (screen) {
            screen.classList.add('active');
            this.state.screen = screenName;
        }
    },

    /**
     * Start the game
     */
    startGame() {
        AudioEngine.resume();
        AudioEngine.startRoomTone?.();
        this.showScreen('game');
        this.state.hasStarted = true;

        if (this.state.endingAvailable) {
            this.elements.finalChord?.classList.remove('hidden');
        }

        this.refreshHint();
        this.armIdleHaunt();
    },

    // ========================================
    // THE MACHINE PLAYS ITSELF (idle haunting)
    // ========================================

    hauntWhispers: [
        'the machine hums a chord no one has played...',
        'two reels turn on their own, listening for each other',
        'something in the tapes is rehearsing',
        'a chord you have not found is finding itself',
    ],

    armIdleHaunt() {
        if (this.state.hauntTimer) clearTimeout(this.state.hauntTimer);
        const delay = this.state.hauntCount > 0 ? 65000 : 45000;
        this.state.hauntTimer = setTimeout(() => this.idleHaunt(), delay);
    },

    idleHaunt() {
        // Only haunt an idle, visible stage — and let onboarding breathe
        if (this.state.screen !== 'game' || this.state.isDialogueActive ||
            document.hidden || this.state.combinationsPlayed.size < 3) {
            this.armIdleHaunt();
            return;
        }

        const letters = this.pickHauntCombo();
        if (letters) {
            const midis = letters.map(l => 60 + (AudioEngine.noteValues[l] ?? 0));
            AudioEngine.playGhostChord?.(midis);
            if (typeof Mellotron !== 'undefined' && Mellotron.hauntLetters) {
                Mellotron.hauntLetters(letters, 5500);
            }
            this.showWhisper(this.hauntWhispers[this.state.hauntCount % this.hauntWhispers.length]);
            this.state.hauntCount += 1;
        }
        this.armIdleHaunt();
    },

    /**
     * Choose a chord the machine hums to itself: unplayed Arendt trios
     * first (while she is hidden), then any undiscovered combination.
     */
    pickHauntCombo() {
        const played = this.state.combinationsPlayed;
        let candidates = [];

        if (!this.state.philosophersUnlocked.has('arendt') && this.state.onboardingStage >= 3) {
            candidates = GameData.arendtTriggers.threeNote
                .filter(k => !played.has('trio_' + k))
                .map(k => k.split('_'));
        }

        if (candidates.length === 0 && typeof Syntheses !== 'undefined') {
            const pools = [
                [Syntheses.twoNote, 'duo_'.length],
                [Syntheses.threeNote, 'trio_'.length],
                [Syntheses.fourNote, 'quartet_'.length],
            ];
            for (const [table, prefixLen] of pools) {
                for (const key of Object.keys(table)) {
                    if (!played.has(key)) candidates.push(key.slice(prefixLen).split('_'));
                }
                if (candidates.length > 0) break;
            }
        }

        if (candidates.length === 0) return null;
        return candidates[Math.floor(Math.random() * candidates.length)];
    },

    showWhisper(text) {
        const el = document.getElementById('haunt-whisper');
        if (!el) return;
        el.textContent = text;
        el.classList.add('visible');
        setTimeout(() => el.classList.remove('visible'), 6000);
    },

    /**
     * Staged coach marks: the hint line advances as the player discovers
     * singles, then duos, then deeper chords.
     */
    hintLines: [
        'Press a key to commune with a philosopher...',
        'Now hold a second key - two voices make a debate.',
        'Keys stay held. Three and four voices go deeper... and the machine keeps a secret.',
        null,
    ],

    setOnboardingStage(stage) {
        if (stage <= this.state.onboardingStage) return;
        this.state.onboardingStage = stage;
        this.saveState();
        this.refreshHint();
    },

    refreshHint() {
        const hint = this.elements.instructionsHint;
        const line = this.hintLines[Math.min(this.state.onboardingStage, this.hintLines.length - 1)];
        if (!hint) return;

        if (line === null || line === undefined) {
            hint.classList.add('faded');
            return;
        }

        if (this.elements.hintLine) {
            this.elements.hintLine.textContent = line;
        }
        hint.classList.remove('faded');

        if (this.state.hintFadeTimer) clearTimeout(this.state.hintFadeTimer);
        this.state.hintFadeTimer = setTimeout(() => {
            hint.classList.add('faded');
        }, 12000);
    },

    /**
     * Reset everything and return to the title screen
     */
    resetGame() {
        this.state.philosophersUnlocked = new Set();
        Object.keys(this.state.resonance).forEach(id => { this.state.resonance[id] = 0; });
        this.state.combinationsPlayed = new Set();
        this.state.endingAvailable = false;
        this.state.onboardingStage = 0;
        this.state.combosSinceArendt = 0;
        this.state.arendtKeyPresses = 0;
        this.state.hauntCount = 0;
        Object.values(GameData.philosophers).forEach(p => { p.unlocked = false; });

        this.clearState();
        this.hideDialogue();
        this.hidePhilosophers();
        if (typeof Mellotron !== 'undefined' && Mellotron.releaseAll) {
            Mellotron.releaseAll();
        }
        this.elements.finalChord?.classList.add('hidden');
        this.updateUI();
        this.showScreen('title');
    },

    /**
     * Handle key press from Mellotron
     */
    onKeyPress(key) {
        this.state.activeKeys.push(key);

        // Human hands quiet the haunting
        this.armIdleHaunt();

        // A new pressed key interrupts any running dialogue
        this.interruptDialogue();

        if (this.state.keyPressTimeout) {
            clearTimeout(this.state.keyPressTimeout);
        }
        this.state.keyPressTimeout = setTimeout(() => {
            this.processKeyChord();
        }, this.config.chordDetectionTime);
    },

    /**
     * Handle key release from Mellotron
     */
    onKeyRelease(key) {
        const index = this.state.activeKeys.findIndex(k => k.index === key.index);
        if (index > -1) {
            this.state.activeKeys.splice(index, 1);
        }

        this.updateChordDisplay();

        if (this.state.activeKeys.length === 0 && !this.state.isDialogueActive) {
            setTimeout(() => {
                if (this.state.activeKeys.length === 0 && !this.state.isDialogueActive) {
                    this.hidePhilosophers();
                }
            }, 500);
        }
    },

    /**
     * Process the chord/keys that were pressed together
     */
    processKeyChord() {
        const keys = [...this.state.activeKeys];
        if (keys.length === 0) return;

        // Only white keys carry philosopher mappings
        const whiteKeys = keys.filter(k => !k.isBlack && k.noteLetter);
        const noteLetters = [...new Set(whiteKeys.map(k => k.noteLetter))].sort();
        const numNotes = noteLetters.length;

        this.updateChordDisplay();

        if (numNotes === 0) {
            // Black keys alone are sound only — except the Eighth Key,
            // once its owner has been found
            if (keys.length === 1 && keys[0].midiNote === 75 &&
                this.state.philosophersUnlocked.has('arendt')) {
                this.showEighthKeyResponse();
            }
            return;
        } else if (numNotes === 7) {
            this.showFullCouncil(noteLetters);
        } else if (numNotes === 1) {
            this.showSingleNoteResponse(whiteKeys[0]);
        } else if (numNotes === 2) {
            this.showTwoNoteDialogue(noteLetters);
        } else if (numNotes === 3) {
            this.showThreeNoteSynthesis(noteLetters);
        } else {
            this.showFourNoteSynthesis(noteLetters.slice(0, 4));
        }
    },

    // ========================================
    // THE EIGHTH KEY
    // After Arendt is found, the highest black key - the note between -
    // becomes hers.
    // ========================================

    eighthKeyLines: [
        "So you found the key between the keys. Of course this is where I live - my century was not given a note in the old octave either.",
        "The others each have a key, a color, a position. I keep a question instead: when the sorting of people into orders is finished, where do the sorted-out go? I speak for the remainder.",
        "Do not press this key for answers. Press it when the other seven agree too quickly.",
    ],

    showEighthKeyResponse() {
        const beats = [];
        if (this.state.arendtKeyPresses === 0) {
            beats.push({ kind: 'stage', arendt: true, text: 'A key that was never tuned - and yet it sounds.' });
            this.state.combinationsPlayed.add('eighth_key');
            this.saveState();
        }
        const line = this.eighthKeyLines[this.state.arendtKeyPresses % this.eighthKeyLines.length];
        this.state.arendtKeyPresses += 1;

        beats.push({ kind: 'line', speaker: 'arendt', text: line });
        this.addResonance('arendt', 2);
        this.showPhilosopher('arendt', 'center');
        this.startBeats(beats);
    },

    // ========================================
    // THE FULL COUNCIL
    // All seven white notes at once - the machine's hidden finale.
    // ========================================

    showFullCouncil(noteLetters) {
        // The council will not sit without its witness
        if (!this.state.philosophersUnlocked.has('arendt')) {
            AudioEngine.playSFX('dissonance');
            this.startBeats([{
                kind: 'stage',
                arendt: true,
                text: 'Seven keys strain against one another... the machine trembles, and holds back. An eighth reel has not yet woken - and the council will not sit without its witness.',
            }]);
            return;
        }

        const entry = (typeof Syntheses !== 'undefined') ? Syntheses.council : null;
        if (!entry) {
            this.startBeats([{ kind: 'stage', text: 'The tape hisses... this session is lost to time.' }]);
            return;
        }

        Object.keys(GameData.notePhilosophers).forEach(n =>
            this.unlockPhilosopher(GameData.notePhilosophers[n]));

        if (!this.state.isReplay) {
            Object.keys(this.state.resonance).forEach(id => this.addResonance(id, 5));
            this.state.combinationsPlayed.add('council');
            this.saveState();
        }

        const beats = [{ kind: 'title', title: entry.title, subtitle: entry.preamble }];
        entry.exchanges.forEach(ex => {
            beats.push({ kind: 'line', speaker: ex.speaker, text: ex.text, spotlight: true });
        });
        if (entry.arendtEntry) {
            beats.push({ kind: 'stage', arendt: true, text: entry.arendtEntry.intro });
            beats.push({ kind: 'line', speaker: 'arendt', text: entry.arendtEntry.line });
        }
        beats.push({ kind: 'stage', text: entry.finale });
        beats.push({ kind: 'concord', text: entry.resolution, noteLetters });

        this.startBeats(beats);
    },

    /**
     * Update the latched-keys chip strip from what's actually held
     */
    updateChordDisplay() {
        const display = document.getElementById('chord-display');
        if (!display) return;

        const pressed = (typeof Mellotron !== 'undefined' && Mellotron.getPressedKeys)
            ? Mellotron.getPressedKeys()
            : [];
        const whiteKeys = pressed.filter(k => !k.isBlack && k.noteLetter);
        const noteLetters = [...new Set(whiteKeys.map(k => k.noteLetter))].sort();

        if (pressed.length === 0) {
            display.classList.remove('visible');
            return;
        }

        const chipsEl = display.querySelector('.chord-chips');
        const chordNameEl = display.querySelector('.chord-name');

        if (chipsEl) {
            let html = '';
            noteLetters.forEach(note => {
                const philId = GameData.notePhilosophers[note];
                const phil = philId && GameData.philosophers[philId];
                const name = phil ? phil.name.split(' ').pop() : '';
                const color = phil ? phil.color : '#D4A574';
                html += `<span class="note-chip" style="--chip-color: ${color}">` +
                        `<span class="note-chip-dot"></span>${note}${name ? ' · ' + name : ''}</span>`;
            });
            const blackCount = pressed.filter(k => k.isBlack).length;
            if (blackCount > 0) {
                html += `<span class="note-chip note-chip--mute"><span class="note-chip-dot"></span>` +
                        `${blackCount} accidental${blackCount > 1 ? 's' : ''}</span>`;
            }
            chipsEl.innerHTML = html;
        }

        if (chordNameEl) {
            if (noteLetters.length >= 2 && typeof ChordDetection !== 'undefined') {
                const chordInfo = ChordDetection.getChordDisplay(noteLetters);
                chordNameEl.textContent = '♪ ' + chordInfo.chordName +
                    (chordInfo.fullChordName ? ' — ' + chordInfo.fullChordName : '');
                chordNameEl.style.display = 'block';
            } else {
                chordNameEl.style.display = 'none';
            }
        }

        display.classList.add('visible');
    },

    // ========================================
    // CONTENT LOOKUP + BEAT CONSTRUCTION
    // ========================================

    /**
     * Show single note response (philosopher quote based on octave)
     */
    showSingleNoteResponse(key) {
        const noteLetter = key.noteLetter;
        const octaveLevel = key.octaveLevel || 'mid';
        if (!noteLetter) return;

        const philosopherId = GameData.notePhilosophers[noteLetter];
        const philosopher = philosopherId && GameData.philosophers[philosopherId];
        if (!philosopher) return;

        let quote;
        if (typeof Syntheses !== 'undefined' && Syntheses.singleNotes) {
            const noteQuotes = Syntheses.singleNotes[philosopherId];
            if (noteQuotes && noteQuotes[octaveLevel]) {
                quote = noteQuotes[octaveLevel].text;
            }
        }
        if (!quote) {
            quote = philosopher.name + ' ponders silently...';
        }

        this.unlockPhilosopher(philosopherId);
        this.addResonance(philosopherId, 3);
        this.state.combinationsPlayed.add(noteLetter);
        this.saveState();
        this.setOnboardingStage(1);

        this.showPhilosopher(philosopherId, 'center');
        this.startBeats([{ kind: 'line', speaker: philosopherId, text: quote }]);
    },

    /**
     * Show two-note dialogue between philosophers
     */
    showTwoNoteDialogue(noteLetters) {
        const sortedNotes = [...noteLetters].sort();
        const phil1Id = GameData.notePhilosophers[sortedNotes[0]];
        const phil2Id = GameData.notePhilosophers[sortedNotes[1]];

        if (!phil1Id || !phil2Id || phil1Id === phil2Id) {
            this.showSingleNoteResponse({ noteLetter: sortedNotes[0], octaveLevel: 'mid' });
            return;
        }

        const dialogueKey = 'duo_' + sortedNotes.join('_');
        const entry = (typeof Syntheses !== 'undefined' && Syntheses.twoNote)
            ? Syntheses.twoNote[dialogueKey]
            : null;

        this.unlockPhilosopher(phil1Id);
        this.unlockPhilosopher(phil2Id);
        this.addResonance(phil1Id, 5);
        this.addResonance(phil2Id, 5);
        this.state.combinationsPlayed.add(dialogueKey);
        this.saveState();
        this.setOnboardingStage(2);

        this.showPhilosopher(phil1Id, 'left');
        this.showPhilosopher(phil2Id, 'right');

        if (!entry) {
            this.startBeats([{ kind: 'stage', text: 'The tape hisses... this exchange is lost to time.' }]);
            return;
        }

        this.startBeats(this.buildBeats('duo', entry, sortedNotes));
    },

    /**
     * Show three-note synthesis (may summon Arendt)
     */
    showThreeNoteSynthesis(noteLetters) {
        const sortedNotes = [...noteLetters].sort();
        const synthesisKey = 'trio_' + sortedNotes.join('_');
        const philosophers = sortedNotes.map(n => GameData.notePhilosophers[n]).filter(Boolean);

        if (philosophers.length < 3) {
            this.showTwoNoteDialogue(sortedNotes.slice(0, 2));
            return;
        }

        const entry = (typeof Syntheses !== 'undefined' && Syntheses.threeNote)
            ? Syntheses.threeNote[synthesisKey]
            : null;
        const arendtAppears = !!(entry && entry.arendtAppears);

        philosophers.forEach(id => this.unlockPhilosopher(id));
        philosophers.forEach(id => this.addResonance(id, 8));
        if (arendtAppears) {
            this.unlockPhilosopher('arendt');
            this.addResonance('arendt', 15);
        }
        this.state.combinationsPlayed.add(synthesisKey);
        this.saveState();
        this.setOnboardingStage(3);
        this.trackArendt(arendtAppears);

        const slots = ['left', 'center', 'right'];
        philosophers.forEach((id, i) => this.showPhilosopher(id, slots[i]));

        if (!entry) {
            this.startBeats([{ kind: 'stage', text: 'The tape hisses... this exchange is lost to time.' }]);
            return;
        }

        this.startBeats(this.withArendtNudge(this.buildBeats('trio', entry, sortedNotes), arendtAppears));
    },

    /**
     * Show four-note grand synthesis (may summon Arendt)
     */
    showFourNoteSynthesis(noteLetters) {
        const sortedNotes = [...noteLetters].sort().slice(0, 4);
        const synthesisKey = 'quartet_' + sortedNotes.join('_');
        const philosophers = sortedNotes.map(n => GameData.notePhilosophers[n]).filter(Boolean);

        if (philosophers.length < 4) {
            this.showThreeNoteSynthesis(sortedNotes.slice(0, 3));
            return;
        }

        const entry = (typeof Syntheses !== 'undefined' && Syntheses.fourNote)
            ? Syntheses.fourNote[synthesisKey]
            : null;
        const arendtAppears = !!(entry && entry.arendtAppears);

        philosophers.forEach(id => this.unlockPhilosopher(id));
        philosophers.forEach(id => this.addResonance(id, 10));
        if (arendtAppears) {
            this.unlockPhilosopher('arendt');
            this.addResonance('arendt', 15);
        }
        this.state.combinationsPlayed.add(synthesisKey);
        this.saveState();
        this.setOnboardingStage(3);
        this.trackArendt(arendtAppears);

        // Only 3 slots; the fourth voice speaks from the dark
        const slots = ['left', 'center', 'right'];
        philosophers.slice(0, 3).forEach((id, i) => this.showPhilosopher(id, slots[i]));

        if (!entry) {
            this.startBeats([{ kind: 'stage', text: 'The tape hisses... this exchange is lost to time.' }]);
            return;
        }

        this.startBeats(this.withArendtNudge(this.buildBeats('quartet', entry, sortedNotes), arendtAppears));
    },

    /**
     * Track deep chords played without finding the eighth voice
     */
    trackArendt(arendtAppears) {
        if (arendtAppears) {
            this.state.combosSinceArendt = 0;
        } else if (!this.state.philosophersUnlocked.has('arendt')) {
            this.state.combosSinceArendt += 1;
        }
    },

    /**
     * Every fifth deep chord without her, the machine hints at the
     * eighth reel — inserted as a stage beat just before the concord.
     */
    withArendtNudge(beats, arendtAppears) {
        if (arendtAppears) return beats;
        if (this.state.philosophersUnlocked.has('arendt')) return beats;
        if (this.state.combosSinceArendt === 0 || this.state.combosSinceArendt % 5 !== 0) return beats;

        const nudge = {
            kind: 'stage',
            arendt: true,
            text: 'Somewhere in the machine, an eighth reel stirs... it listens for the chords where power talks too loudly among itself.',
        };
        beats.splice(beats.length - 1, 0, nudge);
        return beats;
    },

    /**
     * Build the typed beat sequence for an entry.
     * Beats: title -> lines -> stage (tension/climax/finale/Arendt intro)
     *        -> concord (the resolution payoff).
     */
    buildBeats(tier, entry, noteLetters) {
        const beats = [];
        const names = (entry.philosophers || [])
            .map(id => GameData.philosophers[id]?.name)
            .filter(Boolean);

        beats.push({
            kind: 'title',
            title: entry.title,
            subtitle: entry.preamble || names.join('  ·  '),
        });

        const pushExchanges = (exchanges) => {
            (exchanges || []).forEach(ex => {
                beats.push({ kind: 'line', speaker: ex.speaker, text: ex.text });
            });
        };

        if (tier === 'quartet') {
            (entry.movements || []).forEach((mov, i) => {
                if (mov.theme && (entry.movements.length > 1 || i > 0)) {
                    beats.push({ kind: 'movement', text: mov.theme, index: i + 1 });
                }
                pushExchanges(mov.exchanges);
            });
        } else {
            pushExchanges(entry.exchanges);
        }

        if (entry.arendtAppears && entry.arendtEntry) {
            beats.push({ kind: 'stage', text: entry.arendtEntry.intro, arendt: true });
            beats.push({ kind: 'line', speaker: 'arendt', text: entry.arendtEntry.line });
        }

        const tensionText = tier === 'duo' ? entry.tension
            : tier === 'trio' ? entry.climax
            : entry.finale;
        if (tensionText) {
            beats.push({ kind: 'stage', text: tensionText });
        }

        beats.push({ kind: 'concord', text: entry.resolution, noteLetters });

        return beats;
    },

    // ========================================
    // BEAT-DRIVEN DIALOGUE RENDERING
    // ========================================

    /**
     * Begin a beat sequence
     */
    startBeats(beats) {
        if (!beats || beats.length === 0) return;

        this.stopTyping();
        this.exitConcord();

        this.state.beatQueue = [...beats];
        this.state.beatTotal = beats.length;
        this.state.beatIndex = 0;
        this.state.isDialogueActive = true;
        this.state.inputLockUntil = 0;

        this.elements.dialogueContainer.classList.remove('hidden', 'interrupted');
        this.renderBeatDots();
        this.nextBeat();
    },

    /**
     * Advance: complete typing first, then move to the next beat
     */
    advanceDialogue() {
        if (!this.state.isDialogueActive) return;
        if (Date.now() < this.state.inputLockUntil) return;

        if (this.state.typing) {
            this.completeTyping();
            return;
        }

        if (this.state.beatQueue.length === 0) {
            this.hideDialogue();
            return;
        }

        this.nextBeat();
    },

    /**
     * Render the next beat in the queue
     */
    nextBeat() {
        const beat = this.state.beatQueue.shift();
        if (!beat) {
            this.hideDialogue();
            return;
        }

        this.state.currentBeat = beat;
        this.state.beatIndex += 1;
        this.updateBeatDots();

        if (beat.kind !== 'line') {
            this.setSpeaking(null);
        }

        const box = this.elements.dialogueBox;
        box.classList.toggle('beat-title', beat.kind === 'title');
        box.classList.toggle('beat-stage', beat.kind === 'stage' || beat.kind === 'movement');
        box.classList.toggle('beat-arendt-intro', !!beat.arendt);

        switch (beat.kind) {
            case 'title': {
                this.elements.speakerName.textContent = beat.title;
                this.elements.speakerName.style.removeProperty('--speaker-color');
                this.typeText(beat.subtitle || '');
                break;
            }
            case 'movement': {
                this.elements.speakerName.textContent = 'Movement ' + this.romanize(beat.index);
                this.elements.speakerName.style.removeProperty('--speaker-color');
                this.typeText(beat.text);
                break;
            }
            case 'stage': {
                this.elements.speakerName.textContent = '';
                this.elements.speakerName.style.removeProperty('--speaker-color');
                this.typeText(beat.text);
                break;
            }
            case 'line': {
                const philosopher = GameData.philosophers[beat.speaker];
                this.elements.speakerName.textContent = philosopher ? philosopher.name : '';
                if (philosopher) {
                    this.elements.speakerName.style.setProperty('--speaker-color', philosopher.color);
                }
                if (beat.speaker === 'arendt' && !this.state.philosophersUnlocked.has('arendt')) {
                    this.unlockPhilosopher('arendt');
                }
                if (beat.speaker === 'arendt' || beat.spotlight) {
                    this.showPhilosopher(beat.speaker, 'center');
                }
                this.setSpeaking(beat.speaker);
                AudioEngine.playMotif?.(beat.speaker);
                this.typeText(beat.text);
                break;
            }
            case 'concord': {
                this.enterConcord(beat);
                break;
            }
        }

        this.updateContinueLabel(beat);
    },

    /**
     * The payoff: dissonance resolves, the argument lands in concord
     */
    enterConcord(beat) {
        const box = this.elements.dialogueBox;
        box.classList.add('concord');
        this.elements.gameScreen.classList.add('concord');

        // Hairline ignites with the involved philosophers' ghost colors
        const colors = (beat.noteLetters || [])
            .map(n => GameData.philosophers[GameData.notePhilosophers[n]]?.color)
            .filter(Boolean);
        if (colors.length > 0) {
            const gradient = 'linear-gradient(to right, transparent, ' + colors.join(', ') + ', transparent)';
            box.style.setProperty('--concord-gradient', gradient);
        }

        this.elements.speakerName.textContent = '♮ Concord';
        this.elements.speakerName.style.removeProperty('--speaker-color');

        this.playConcordAudio(beat.noteLetters || []);
        this.state.inputLockUntil = Date.now() + this.config.concordLockMs;

        this.typeText(beat.text);
    },

    /**
     * Concord audio: the held chord comes into tune
     * (upgraded by the audio engine's resolveConcord when available)
     */
    playConcordAudio(noteLetters) {
        const held = (typeof Mellotron !== 'undefined' && Mellotron.getPressedKeys)
            ? Mellotron.getPressedKeys().map(k => k.midiNote)
            : [];
        if (AudioEngine.resolveConcord) {
            AudioEngine.resolveConcord(held, noteLetters);
        } else {
            AudioEngine.playSFX('harmony-chime');
        }
    },

    /**
     * Remove concord staging from the scene
     */
    exitConcord() {
        this.elements.dialogueBox?.classList.remove('concord');
        this.elements.gameScreen?.classList.remove('concord');
    },

    /**
     * Update the continue button's label for the current beat
     */
    updateContinueLabel(beat) {
        const btn = this.elements.dialogueContinue;
        if (!btn) return;

        const next = this.state.beatQueue[0];
        let label = 'Continue';
        if (beat.kind === 'concord') {
            label = 'Let it ring';
        } else if (next && next.kind === 'concord') {
            label = 'Resolve';
        } else if (beat.kind === 'title') {
            label = 'Listen';
        }
        btn.textContent = label;
        btn.classList.remove('hidden');
    },

    /**
     * Beat progress dots
     */
    renderBeatDots() {
        const el = this.elements.beatProgress;
        if (!el) return;
        if (this.state.beatTotal <= 1) {
            el.innerHTML = '';
            return;
        }
        let html = '';
        for (let i = 0; i < this.state.beatTotal; i++) {
            html += '<span class="beat-dot"></span>';
        }
        el.innerHTML = html;
    },

    updateBeatDots() {
        const el = this.elements.beatProgress;
        if (!el) return;
        const dots = el.querySelectorAll('.beat-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('done', i < this.state.beatIndex);
        });
    },

    /**
     * Typewriter reveal
     */
    typeText(text) {
        this.stopTyping();
        const el = this.elements.dialogueText;
        this.state.typingFull = text;

        if (this.reducedMotion || !text) {
            el.textContent = text;
            return;
        }

        el.textContent = '';
        this.state.typing = true;
        let i = 0;
        // Slightly faster for long passages so quartets don't drag
        const speed = text.length > 240 ? Math.max(7, this.config.dialogueTypingSpeed - 5)
            : this.config.dialogueTypingSpeed;
        this.state.typingTimer = setInterval(() => {
            i += 1;
            el.textContent = text.slice(0, i);
            if (i >= text.length) {
                this.stopTyping();
            }
        }, speed);
    },

    completeTyping() {
        this.stopTyping();
        this.elements.dialogueText.textContent = this.state.typingFull;
    },

    stopTyping() {
        if (this.state.typingTimer) {
            clearInterval(this.state.typingTimer);
            this.state.typingTimer = null;
        }
        this.state.typing = false;
    },

    /**
     * New key presses fade out a running dialogue instead of clobbering it
     */
    interruptDialogue() {
        if (!this.state.isDialogueActive) return;

        this.stopTyping();
        this.state.beatQueue = [];
        this.exitConcord();

        const container = this.elements.dialogueContainer;
        container.classList.add('interrupted');
        setTimeout(() => {
            if (container.classList.contains('interrupted')) {
                container.classList.add('hidden');
                container.classList.remove('interrupted');
            }
        }, 220);
        this.state.isDialogueActive = false;
    },

    /**
     * Hide dialogue box
     */
    hideDialogue() {
        this.stopTyping();
        this.exitConcord();
        this.setSpeaking(null);
        this.elements.dialogueContainer.classList.add('hidden');
        this.elements.dialogueContainer.classList.remove('interrupted');
        this.state.isDialogueActive = false;
        this.state.beatQueue = [];
        this.state.currentBeat = null;
        this.state.isReplay = false;

        if (this.state.activeKeys.length === 0) {
            this.hidePhilosophers();
        }
    },

    // ========================================
    // PHILOSOPHER PRESENCE
    // ========================================

    /**
     * Show a philosopher portrait
     */
    showPhilosopher(philosopherId, position) {
        const philosopher = GameData.philosophers[philosopherId];
        if (!philosopher) return;

        const slot = this.elements['philosopher' + position.charAt(0).toUpperCase() + position.slice(1)];
        if (!slot) return;

        slot.innerHTML = '';
        const portrait = document.createElement('div');
        portrait.className = `philosopher-portrait ${philosopherId}`;
        if (typeof Portraits !== 'undefined' && Portraits.render) {
            portrait.innerHTML = Portraits.render(philosopherId);
        } else {
            portrait.style.backgroundColor = philosopher.color;
            portrait.style.opacity = '0.8';
            portrait.style.borderRadius = '50%';
            portrait.style.boxShadow = `0 0 30px ${philosopher.color}`;
        }

        slot.appendChild(portrait);
        slot.classList.add('visible');

        AudioEngine.playSFX('ghost-appear');
    },

    /**
     * Hide all philosopher portraits
     */
    hidePhilosophers() {
        ['Left', 'Center', 'Right'].forEach(pos => {
            const slot = this.elements['philosopher' + pos];
            if (slot) {
                slot.classList.remove('visible', 'speaking');
            }
        });
    },

    /**
     * Spotlight whichever ghost is currently speaking
     */
    setSpeaking(philosopherId) {
        ['Left', 'Center', 'Right'].forEach(pos => {
            const slot = this.elements['philosopher' + pos];
            if (!slot) return;
            const speaking = philosopherId &&
                slot.querySelector('.philosopher-portrait.' + philosopherId) !== null;
            slot.classList.toggle('speaking', !!speaking);
        });
    },

    // ========================================
    // RESONANCE + PROGRESSION
    // ========================================

    /**
     * Unlock a philosopher
     */
    unlockPhilosopher(philosopherId) {
        if (!this.state.philosophersUnlocked.has(philosopherId)) {
            this.state.philosophersUnlocked.add(philosopherId);
            GameData.philosophers[philosopherId].unlocked = true;
            if (philosopherId === 'arendt' && typeof Mellotron !== 'undefined') {
                Mellotron.render(); // the Eighth Key begins to glow
            }
            this.updateUI();
            this.saveState();
        }
    },

    /**
     * Add resonance to a philosopher
     */
    addResonance(philosopherId, amount) {
        if (!this.state.resonance.hasOwnProperty(philosopherId)) return;

        this.state.resonance[philosopherId] = Math.min(100, this.state.resonance[philosopherId] + amount);

        this.updateResonanceDisplay();
        this.saveState();
        this.checkGameEnd();
    },

    /**
     * Get the top resonating philosophers
     */
    getTopResonances(count = 3) {
        return Object.entries(this.state.resonance)
            .filter(([id, val]) => val > 0)
            .sort((a, b) => b[1] - a[1])
            .slice(0, count);
    },

    /**
     * Update the resonance display panel
     */
    updateResonanceDisplay() {
        const container = this.elements.resonanceBars;
        if (!container) return;

        const topResonances = this.getTopResonances(4);

        if (topResonances.length === 0) {
            container.innerHTML = '<div class="resonance-empty">No voices yet...</div>';
            return;
        }

        let html = '';
        topResonances.forEach(([philId, value]) => {
            const philosopher = GameData.philosophers[philId];
            if (!philosopher) return;

            const percentage = Math.min(100, value);
            const color = philosopher.color || '#D4A574';
            const shortName = philosopher.name.split(' ').pop();

            html += `
                <div class="resonance-bar-container">
                    <div class="resonance-bar-label">${shortName}</div>
                    <div class="resonance-bar-track">
                        <div class="resonance-bar-fill" style="width: ${percentage}%; background: ${color};"></div>
                    </div>
                    <div class="resonance-bar-value">${Math.round(value)}</div>
                </div>
            `;
        });

        container.innerHTML = html;
    },

    /**
     * Update UI elements
     */
    updateUI() {
        if (this.elements.unlockedCount) {
            this.elements.unlockedCount.textContent = this.state.philosophersUnlocked.size;
        }
        this.updateResonanceDisplay();
    },

    /**
     * When the thresholds are met, the ending is invited — never forced.
     */
    checkGameEnd() {
        if (this.state.endingAvailable) return;

        const meaningfulConnections = Object.values(this.state.resonance)
            .filter(val => val >= 30).length;

        if (meaningfulConnections >= 3 && this.state.combinationsPlayed.size >= 15) {
            this.state.endingAvailable = true;
            this.saveState();
            this.elements.finalChord?.classList.remove('hidden');
        }
    },

    /**
     * Trigger the ending sequence (via the Final Chord button)
     */
    triggerEnding() {
        const topResonances = this.getTopResonances(3);
        if (topResonances.length === 0) return;

        const [topPhilId] = topResonances[0];

        let endingType;
        if (topPhilId === 'hobbes' || topPhilId === 'marx') {
            endingType = 'order';
        } else if (topPhilId === 'locke' || topPhilId === 'mill' || topPhilId === 'voltaire') {
            endingType = 'freedom';
        } else if (topPhilId === 'arendt') {
            endingType = 'witness';
        } else {
            endingType = 'balance';
        }

        const ending = GameData.endings[endingType] || GameData.endings['balance'];
        const topNames = topResonances.map(([id]) => GameData.philosophers[id]?.name || id).join(', ');

        this.elements.endingTitle.textContent = ending.title;
        this.elements.endingText.textContent = ending.text;

        let summaryHtml = `<em>${ending.philosophyQuote}</em>`;
        summaryHtml += `<div class="ending-resonance">`;
        summaryHtml += `<p>Your strongest connections: <strong>${topNames}</strong></p>`;
        summaryHtml += `<p>Unique dialogues discovered: <strong>${this.state.combinationsPlayed.size}</strong></p>`;
        summaryHtml += `</div>`;
        this.elements.endingPhilosophy.innerHTML = summaryHtml;

        this.hideDialogue();
        this.hidePhilosophers();
        if (typeof Mellotron !== 'undefined' && Mellotron.releaseAll) {
            Mellotron.releaseAll();
        }
        AudioEngine.stopAll();
        AudioEngine.stopRoomTone?.();
        AudioEngine.playSFX('harmony-chime');
        this.showScreen('ending');
    },

    // ========================================
    // CODEX
    // ========================================

    // ========================================
    // THE TAPE ARCHIVE
    // Every debate you complete is recorded to a reel. Replay any of them.
    // ========================================

    openArchive() {
        AudioEngine.playSFX('page-turn');
        this.state.archiveOpen = true;
        this.renderArchive();
        document.getElementById('archive-modal')?.classList.remove('hidden');
    },

    closeArchive() {
        this.state.archiveOpen = false;
        document.getElementById('archive-modal')?.classList.add('hidden');
    },

    renderArchive() {
        const sections = document.getElementById('archive-sections');
        const countEl = document.getElementById('archive-count');
        if (!sections || typeof Syntheses === 'undefined') return;

        const played = this.state.combinationsPlayed;
        const tiers = [
            ['Duets', Syntheses.twoNote, 'duo_'.length],
            ['Trios', Syntheses.threeNote, 'trio_'.length],
            ['Quartets', Syntheses.fourNote, 'quartet_'.length],
        ];

        let discovered = 0, total = 0;
        let html = '';

        for (const [label, table, prefixLen] of tiers) {
            const keys = Object.keys(table);
            const found = keys.filter(k => played.has(k)).length;
            discovered += found;
            total += keys.length;

            html += `<div class="archive-tier"><h3>${label} <span>${found} / ${keys.length}</span></h3><div class="reel-grid">`;
            for (const key of keys) {
                const entry = table[key];
                const letters = key.slice(prefixLen).split('_');
                if (played.has(key)) {
                    const chord = typeof ChordDetection !== 'undefined'
                        ? ChordDetection.getChordDisplay(letters).fullChordName : '';
                    html += `
                        <div class="reel-card discovered" data-key="${key}" title="Play this tape">
                            <div class="reel-disc"></div>
                            <div class="reel-title">${entry.title}</div>
                            <div class="reel-notes">${letters.join(' · ')}${chord ? ' — ' + chord : ''}</div>
                        </div>`;
                } else {
                    html += `
                        <div class="reel-card blank">
                            <div class="reel-disc"></div>
                            <div class="reel-title">unlabeled</div>
                            <div class="reel-notes">${letters.length} voices</div>
                        </div>`;
                }
            }
            html += '</div></div>';
        }

        // The council reel, if the machine has sat in session
        if (played.has('council') && Syntheses.council) {
            html += `<div class="archive-tier"><h3>Session Master <span>1 / 1</span></h3><div class="reel-grid">
                <div class="reel-card discovered reel-card--council" data-key="council" title="Play this tape">
                    <div class="reel-disc"></div>
                    <div class="reel-title">${Syntheses.council.title}</div>
                    <div class="reel-notes">C · D · E · F · G · A · B</div>
                </div></div></div>`;
        }

        sections.innerHTML = html;
        if (countEl) {
            countEl.textContent = `${discovered} of ${total} reels labeled`;
        }

        sections.querySelectorAll('.reel-card.discovered').forEach(card => {
            card.addEventListener('click', () => this.replayCombo(card.dataset.key));
        });
    },

    /**
     * Replay a recorded debate from the archive (no resonance, no unlocks)
     */
    replayCombo(key) {
        this.closeArchive();
        this.state.isReplay = true;

        if (key === 'council') {
            this.showFullCouncil(['C', 'D', 'E', 'F', 'G', 'A', 'B']);
            return;
        }

        let tier, table, prefixLen;
        if (key.startsWith('duo_')) { tier = 'duo'; table = Syntheses.twoNote; prefixLen = 4; }
        else if (key.startsWith('trio_')) { tier = 'trio'; table = Syntheses.threeNote; prefixLen = 5; }
        else { tier = 'quartet'; table = Syntheses.fourNote; prefixLen = 8; }

        const entry = table[key];
        if (!entry) return;

        const letters = key.slice(prefixLen).split('_');
        const philosophers = letters.map(l => GameData.notePhilosophers[l]).filter(Boolean);
        const slots = ['left', 'center', 'right'];
        philosophers.slice(0, 3).forEach((id, i) => this.showPhilosopher(id, slots[i]));

        // The tape starts: a soft arpeggio of the chord it holds
        AudioEngine.playChime?.(AudioEngine.chimeFreqsFromLetters(letters), 0.1);

        this.startBeats(this.buildBeats(tier, entry, letters));
    },

    openCodex() {
        AudioEngine.playSFX('page-turn');
        this.state.codexOpen = true;
        this.renderCodexGrid();
        this.elements.codexModal.classList.remove('hidden');
        this.elements.codexDetail.classList.add('hidden');
    },

    closeCodex() {
        this.state.codexOpen = false;
        this.elements.codexModal.classList.add('hidden');
    },

    showCodexGrid() {
        this.elements.codexDetail.classList.add('hidden');
        this.elements.codexGrid.classList.remove('hidden');
    },

    renderCodexGrid() {
        const grid = this.elements.codexGrid;
        if (!grid) return;

        const philosopherIds = ['hobbes', 'locke', 'rousseau', 'voltaire', 'mill', 'marx', 'nietzsche', 'arendt'];

        let html = '';
        philosopherIds.forEach(id => {
            const philosopher = GameData.philosophers[id];
            if (!philosopher) return;

            const isUnlocked = this.state.philosophersUnlocked.has(id);
            const resonance = this.state.resonance[id] || 0;
            const color = philosopher.color || '#D4A574';

            const portrait = (isUnlocked && typeof Portraits !== 'undefined' && Portraits.render)
                ? Portraits.render(id)
                : (isUnlocked ? philosopher.name.charAt(0) : (id === 'arendt' ? '♮' : '?'));

            // The locked eighth card is a riddle, not a blank
            const lockedName = id === 'arendt' ? 'The Eighth Reel' : 'Unknown';
            const lockedHint = id === 'arendt'
                ? 'She listens when power talks too loudly among itself.'
                : 'Play to discover';

            html += `
                <div class="codex-card ${isUnlocked ? 'unlocked' : 'locked'}"
                     data-philosopher="${id}"
                     style="--phil-color: ${color}">
                    <div class="codex-card-portrait">${portrait}</div>
                    <div class="codex-card-name">
                        ${isUnlocked ? philosopher.name : lockedName}
                    </div>
                    <div class="codex-card-resonance">
                        ${isUnlocked ? `Resonance: ${Math.round(resonance)}` : lockedHint}
                    </div>
                </div>
            `;
        });

        grid.innerHTML = html;

        grid.querySelectorAll('.codex-card.unlocked').forEach(card => {
            card.addEventListener('click', () => {
                this.showCodexDetail(card.dataset.philosopher);
            });
        });
    },

    showCodexDetail(philosopherId) {
        const philosopher = GameData.philosophers[philosopherId];
        if (!philosopher) return;

        const resonance = this.state.resonance[philosopherId] || 0;
        const color = philosopher.color || '#D4A574';

        let noteKey = '';
        for (const [note, id] of Object.entries(GameData.notePhilosophers)) {
            if (id === philosopherId) {
                noteKey = note;
                break;
            }
        }

        const portrait = (typeof Portraits !== 'undefined' && Portraits.render)
            ? Portraits.render(philosopherId)
            : philosopher.name.charAt(0);

        let html = `
            <div class="codex-detail-header" style="--phil-color: ${color}">
                <div class="codex-detail-portrait">${portrait}</div>
                <div class="codex-detail-info">
                    <h3>${philosopher.name}</h3>
                    <p class="codex-detail-key">${noteKey ? 'Key: ' + noteKey : 'The hidden eighth voice'}</p>
                    <p class="codex-detail-resonance">Resonance: ${Math.round(resonance)}</p>
                </div>
            </div>
            <div class="codex-detail-body">
        `;

        const codexEntry = GameData.philosopherCodex?.[philosopherId];
        if (codexEntry) {
            html += `<div class="codex-section">
                <h4>Philosophy</h4>
                <p>${codexEntry.basic}</p>
            </div>`;

            if (resonance >= 25 && codexEntry.insight) {
                html += `<div class="codex-section">
                    <h4>Insight</h4>
                    <p>${codexEntry.insight}</p>
                </div>`;
            }

            if (resonance >= 50 && codexEntry.deep) {
                html += `<div class="codex-section">
                    <h4>Deep Connection</h4>
                    <p>${codexEntry.deep}</p>
                </div>`;
            }

            if (codexEntry.hint) {
                html += `<div class="codex-section codex-hint">
                    <h4>Synthesis Hint</h4>
                    <p>${codexEntry.hint}</p>
                </div>`;
            }
        } else {
            html += `<div class="codex-section">
                <p>A philosopher whose voice echoes through history...</p>
                <p>Continue playing to discover more.</p>
            </div>`;
        }

        html += `</div>`;

        this.elements.codexDetailContent.innerHTML = html;
        this.elements.codexGrid.classList.add('hidden');
        this.elements.codexDetail.classList.remove('hidden');
    },

    // ========================================
    // PERSISTENCE
    // ========================================

    saveState() {
        const saveData = {
            philosophersUnlocked: Array.from(this.state.philosophersUnlocked),
            resonance: this.state.resonance,
            combinationsPlayed: Array.from(this.state.combinationsPlayed),
            endingAvailable: this.state.endingAvailable,
            onboardingStage: this.state.onboardingStage,
            combosSinceArendt: this.state.combosSinceArendt,
            arendtKeyPresses: this.state.arendtKeyPresses,
        };
        try {
            localStorage.setItem('mellotronSave', JSON.stringify(saveData));
        } catch (e) {
            // Storage unavailable (private mode, iframe restrictions) — play on
        }
    },

    loadState() {
        try {
            const saveData = JSON.parse(localStorage.getItem('mellotronSave'));
            if (saveData) {
                this.state.philosophersUnlocked = new Set(saveData.philosophersUnlocked || []);
                this.state.resonance = Object.assign(this.state.resonance, saveData.resonance || {});
                this.state.combinationsPlayed = new Set(saveData.combinationsPlayed || []);
                this.state.endingAvailable = !!saveData.endingAvailable;
                this.state.onboardingStage = saveData.onboardingStage || 0;
                this.state.combosSinceArendt = saveData.combosSinceArendt || 0;
                this.state.arendtKeyPresses = saveData.arendtKeyPresses || 0;

                this.state.philosophersUnlocked.forEach(id => {
                    if (GameData.philosophers[id]) {
                        GameData.philosophers[id].unlocked = true;
                    }
                });

                this.updateUI();
            }
        } catch (e) {
            // No saved state
        }
    },

    clearState() {
        try {
            localStorage.removeItem('mellotronSave');
        } catch (e) { /* ignore */ }
    },

    /**
     * Small roman numeral helper for movement markers
     */
    romanize(n) {
        return ['', 'I', 'II', 'III', 'IV'][n] || String(n);
    }
};

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Game.init();
});
