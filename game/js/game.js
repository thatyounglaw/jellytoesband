/**
 * MAIN GAME ENGINE
 * The Mellotron of Lost Voices
 * Ties together all game systems
 */

const Game = {
    // Game state
    state: {
        screen: 'title', // title, game, ending
        philosophersUnlocked: new Set(),
        // Philosopher resonance - tracks how much you've engaged with each philosopher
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
        combinationsPlayed: new Set(), // Track unique combinations
        currentNoteIndex: 0,
        activeKeys: [],
        keyPressTimeout: null,
        isDialogueActive: false,
        dialogueQueue: [],
        currentDialogue: null,
        currentExchange: 0,
        choices: [],
        hasStarted: false,
        codexOpen: false,
    },

    // Configuration
    config: {
        chordDetectionTime: 300, // ms to wait for additional key presses
        dialogueTypingSpeed: 30, // ms per character
        philosopherDisplayTime: 500, // ms to show philosopher appearing
    },

    // DOM Elements (cached)
    elements: {},

    /**
     * Initialize the game
     */
    init() {
        console.log('Initializing The Mellotron of Lost Voices...');

        // Cache DOM elements
        this.cacheElements();

        // Setup event listeners
        this.setupEventListeners();

        // Initialize subsystems
        Mellotron.init();
        Audio.init();

        // Create dust particles
        this.createDustParticles();

        // Load saved state if exists
        this.loadState();

        // Show title screen
        this.showScreen('title');

        console.log('Game initialized');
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
            audioUnlock: document.getElementById('audio-unlock'),
            unlockAudioBtn: document.getElementById('unlock-audio'),

            // UI Elements
            resonancePanel: document.getElementById('resonance-panel'),
            resonanceBars: document.getElementById('resonance-bars'),
            unlockedCount: document.getElementById('unlocked-count'),
            instructionsHint: document.getElementById('instructions-hint'),

            // Philosopher slots
            philosopherLeft: document.getElementById('philosopher-left'),
            philosopherCenter: document.getElementById('philosopher-center'),
            philosopherRight: document.getElementById('philosopher-right'),

            // Dialogue
            dialogueContainer: document.getElementById('dialogue-container'),
            dialogueBox: document.getElementById('dialogue-box'),
            speakerName: document.getElementById('speaker-name'),
            dialogueText: document.getElementById('dialogue-text'),
            dialogueChoices: document.getElementById('dialogue-choices'),
            dialogueContinue: document.getElementById('dialogue-continue'),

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
        // Start button
        this.elements.startButton?.addEventListener('click', () => this.startGame());

        // Play again
        this.elements.playAgainButton?.addEventListener('click', () => this.resetGame());

        // Audio unlock
        this.elements.unlockAudioBtn?.addEventListener('click', () => {
            Audio.resume();
            this.elements.audioUnlock?.classList.add('hidden');
        });

        // Dialogue continue
        this.elements.dialogueContinue?.addEventListener('click', () => this.advanceDialogue());

        // Codex button
        this.elements.codexButton?.addEventListener('click', () => this.openCodex());
        this.elements.codexClose?.addEventListener('click', () => this.closeCodex());
        this.elements.codexBack?.addEventListener('click', () => this.showCodexGrid());

        // Close codex on background click
        this.elements.codexModal?.addEventListener('click', (e) => {
            if (e.target === this.elements.codexModal) {
                this.closeCodex();
            }
        });
    },

    /**
     * Create floating dust particles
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
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show requested screen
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
        Audio.resume();
        this.showScreen('game');
        this.state.hasStarted = true;

        // Fade out instructions after first key press
        setTimeout(() => {
            this.elements.instructionsHint?.classList.add('faded');
        }, 10000);
    },

    /**
     * Reset and start new game
     */
    resetGame() {
        this.state.philosophersUnlocked = new Set();
        this.state.harmonyBalance = 50;
        this.state.currentNoteIndex = 0;
        this.state.choices = [];
        this.clearState();
        this.updateUI();
        this.showScreen('title');
    },

    /**
     * Handle key press from Mellotron
     */
    onKeyPress(key) {
        // Add to active keys
        this.state.activeKeys.push(key);

        // Clear previous timeout
        if (this.state.keyPressTimeout) {
            clearTimeout(this.state.keyPressTimeout);
        }

        // Wait for additional keys (chord detection)
        this.state.keyPressTimeout = setTimeout(() => {
            this.processKeyChord();
        }, this.config.chordDetectionTime);

        // Fade instructions
        this.elements.instructionsHint?.classList.add('faded');
    },

    /**
     * Handle key release from Mellotron
     */
    onKeyRelease(key) {
        // Remove from active keys
        const index = this.state.activeKeys.findIndex(k => k.index === key.index);
        if (index > -1) {
            this.state.activeKeys.splice(index, 1);
        }

        // Hide philosophers after all keys released
        if (this.state.activeKeys.length === 0 && !this.state.isDialogueActive) {
            setTimeout(() => {
                if (this.state.activeKeys.length === 0) {
                    this.hidePhilosophers();
                }
            }, 500);
        }
    },

    /**
     * Process the chord/keys that were pressed together
     * Now uses note-based lookup instead of concept-based
     */
    processKeyChord() {
        const keys = [...this.state.activeKeys];
        const numKeys = keys.length;

        if (numKeys === 0) return;

        // Filter to white keys only (they have philosopher mappings)
        const whiteKeys = keys.filter(k => !k.isBlack && k.noteLetter);

        // Get unique note letters from pressed white keys
        const noteLetters = [...new Set(whiteKeys.map(k => k.noteLetter))].sort();
        const numNotes = noteLetters.length;

        // Update chord display
        this.updateChordDisplay(whiteKeys, noteLetters);

        if (numNotes === 0) {
            // Only black keys pressed - just play sound, no dialogue
            return;
        } else if (numNotes === 1) {
            // Single note - show quote based on octave
            this.showSingleNoteResponse(whiteKeys[0]);
        } else if (numNotes === 2) {
            // Two notes - dialogue between two philosophers
            this.showTwoNoteDialogue(noteLetters);
        } else if (numNotes === 3) {
            // Three notes - three-way synthesis (may trigger Arendt)
            this.showThreeNoteSynthesis(noteLetters);
        } else {
            // Four+ notes - grand synthesis (may trigger Arendt)
            this.showFourNoteSynthesis(noteLetters.slice(0, 4));
        }
    },

    /**
     * Update the chord display UI
     */
    updateChordDisplay(keys, noteLetters) {
        const display = document.getElementById('chord-display');
        if (!display) return;

        if (noteLetters.length === 0) {
            display.classList.remove('visible');
            return;
        }

        // Get chord info
        const chordInfo = typeof ChordDetection !== 'undefined'
            ? ChordDetection.getChordDisplay(noteLetters)
            : { notes: noteLetters.join(' + '), chordName: '', fullChordName: '' };

        // Get philosopher names
        const philosophers = noteLetters.map(note => {
            const philId = GameData.notePhilosophers[note];
            return philId ? GameData.philosophers[philId].name.split(' ').pop() : note;
        });

        // Update display
        const notesEl = display.querySelector('.chord-notes');
        const chordNameEl = display.querySelector('.chord-name');
        const philosophersEl = display.querySelector('.chord-philosophers');

        if (notesEl) notesEl.textContent = '♪ ' + noteLetters.join(' + ');
        if (chordNameEl && noteLetters.length >= 3) {
            chordNameEl.textContent = chordInfo.chordName + ' (' + chordInfo.fullChordName + ')';
            chordNameEl.style.display = 'block';
        } else if (chordNameEl) {
            chordNameEl.style.display = 'none';
        }
        if (philosophersEl) philosophersEl.textContent = philosophers.join(' • ');

        display.classList.add('visible');
    },

    /**
     * Show single key response (philosopher quote) - LEGACY, kept for backward compatibility
     */
    showSingleKeyResponse(key) {
        // Redirect to note-based response
        this.showSingleNoteResponse(key);
    },

    /**
     * Show single note response (philosopher quote based on octave)
     */
    showSingleNoteResponse(key) {
        const noteLetter = key.noteLetter;
        const octaveLevel = key.octaveLevel || 'mid';

        if (!noteLetter) return; // Black key

        const philosopherId = GameData.notePhilosophers[noteLetter];
        if (!philosopherId) return;

        const philosopher = GameData.philosophers[philosopherId];
        if (!philosopher) return;

        // Try to get octave-based quote from Syntheses, fall back to legacy quotes
        let quote;
        if (typeof Syntheses !== 'undefined' && Syntheses.singleNotes) {
            const noteQuotes = Syntheses.singleNotes[philosopherId];
            if (noteQuotes && noteQuotes[octaveLevel]) {
                quote = noteQuotes[octaveLevel].text;
            }
        }

        // Fall back to legacy quotes if no octave-specific quote
        if (!quote && GameData.quotes && GameData.quotes[philosopherId]) {
            const legacyQuotes = GameData.quotes[philosopherId];
            quote = legacyQuotes.default || Object.values(legacyQuotes)[0];
        }

        if (!quote) {
            quote = `${philosopher.name} ponders silently...`;
        }

        // Unlock philosopher if not already
        this.unlockPhilosopher(philosopherId);

        // Add resonance for engaging with this philosopher
        this.addResonance(philosopherId, 3);

        // Track this as a combination played
        this.state.combinationsPlayed.add(noteLetter);

        // Show philosopher
        this.showPhilosopher(philosopherId, 'center');

        // Show dialogue
        this.showDialogue(philosopher.name, quote);
    },

    /**
     * Show two-key dialogue between philosophers - LEGACY
     */
    showTwoKeyDialogue(concepts) {
        // Convert concepts to note letters if possible, otherwise use legacy
        const noteLetters = concepts.map(c => {
            // Try to find the note that maps to the philosopher for this concept
            const philId = GameData.conceptPhilosophers[c];
            for (const [note, id] of Object.entries(GameData.notePhilosophers)) {
                if (id === philId) return note;
            }
            return null;
        }).filter(Boolean);

        if (noteLetters.length === 2) {
            this.showTwoNoteDialogue(noteLetters);
        } else {
            // Fallback to legacy behavior
            this.showLegacyTwoKeyDialogue(concepts);
        }
    },

    /**
     * Show two-note dialogue between philosophers (new note-based system)
     */
    showTwoNoteDialogue(noteLetters) {
        // Get philosophers for each note
        const phil1Id = GameData.notePhilosophers[noteLetters[0]];
        const phil2Id = GameData.notePhilosophers[noteLetters[1]];

        if (!phil1Id || !phil2Id || phil1Id === phil2Id) {
            // Same philosopher (same note repeated), just show quote
            this.showSingleNoteResponse({ noteLetter: noteLetters[0], octaveLevel: 'mid' });
            return;
        }

        // Build dialogue key (sorted alphabetically)
        const dialogueKey = 'duo_' + noteLetters.sort().join('_');

        // Try to get from Syntheses module
        let dialogue;
        if (typeof Syntheses !== 'undefined' && Syntheses.twoNote && Syntheses.twoNote[dialogueKey]) {
            dialogue = Syntheses.twoNote[dialogueKey];
        }

        // Fall back to legacy dialogues
        if (!dialogue) {
            const legacyKey = [phil1Id, phil2Id].sort().join('-');
            dialogue = GameData.dialogues[legacyKey];
        }

        // If still no dialogue, create generic exchange
        if (!dialogue) {
            const phil1 = GameData.philosophers[phil1Id];
            const phil2 = GameData.philosophers[phil2Id];
            dialogue = {
                philosophers: [phil1Id, phil2Id],
                exchanges: [
                    { speaker: phil1Id, text: phil1.name + " regards the other philosopher thoughtfully." },
                    { speaker: phil2Id, text: phil2.name + " offers a counterpoint." }
                ]
            };
        }

        // Unlock philosophers
        this.unlockPhilosopher(phil1Id);
        this.unlockPhilosopher(phil2Id);

        // Add resonance for engaging with these philosophers
        this.addResonance(phil1Id, 5);
        this.addResonance(phil2Id, 5);

        // Track this combination
        this.state.combinationsPlayed.add(dialogueKey);

        // Show philosophers
        this.showPhilosopher(phil1Id, 'left');
        this.showPhilosopher(phil2Id, 'right');

        // Start dialogue sequence
        const exchanges = dialogue.synthesis ? [
            { speaker: dialogue.synthesis.opening.speaker, text: dialogue.synthesis.opening.text },
            { speaker: dialogue.synthesis.response.speaker, text: dialogue.synthesis.response.text }
        ] : dialogue.exchanges;

        this.startDialogueSequence(exchanges);
    },

    /**
     * Legacy two-key dialogue (concept-based)
     */
    showLegacyTwoKeyDialogue(concepts) {
        const phil1Id = GameData.conceptPhilosophers[concepts[0]];
        const phil2Id = GameData.conceptPhilosophers[concepts[1]];

        if (!phil1Id || !phil2Id || phil1Id === phil2Id) {
            this.showSingleKeyResponse({ concept: concepts[0] });
            return;
        }

        const dialogueKey = [phil1Id, phil2Id].sort().join('-');
        let dialogue = GameData.dialogues[dialogueKey];

        if (!dialogue) {
            const phil1 = GameData.philosophers[phil1Id];
            const phil2 = GameData.philosophers[phil2Id];
            const quote1 = GameData.quotes[phil1Id][concepts[0]] || GameData.quotes[phil1Id].default;
            const quote2 = GameData.quotes[phil2Id][concepts[1]] || GameData.quotes[phil2Id].default;

            dialogue = {
                philosophers: [phil1Id, phil2Id],
                exchanges: [
                    { speaker: phil1Id, text: quote1 },
                    { speaker: phil2Id, text: quote2 }
                ]
            };
        }

        this.unlockPhilosopher(phil1Id);
        this.unlockPhilosopher(phil2Id);
        this.showPhilosopher(dialogue.philosophers[0], 'left');
        this.showPhilosopher(dialogue.philosophers[1], 'right');
        this.startDialogueSequence(dialogue.exchanges);
    },

    /**
     * Show three-key resonance (debate with choices) - LEGACY
     */
    showResonance(concepts) {
        // Convert to note letters if possible
        const noteLetters = concepts.map(c => {
            const philId = GameData.conceptPhilosophers[c];
            for (const [note, id] of Object.entries(GameData.notePhilosophers)) {
                if (id === philId) return note;
            }
            return null;
        }).filter(Boolean);

        if (noteLetters.length >= 3) {
            this.showThreeNoteSynthesis([...new Set(noteLetters)].sort().slice(0, 3));
        } else {
            // Fallback to legacy
            this.showLegacyResonance(concepts);
        }
    },

    /**
     * Show three-note synthesis (new note-based system)
     */
    showThreeNoteSynthesis(noteLetters) {
        const sortedNotes = noteLetters.sort();
        const synthesisKey = 'trio_' + sortedNotes.join('_');

        // Get philosophers
        const philosophers = sortedNotes.map(note => GameData.notePhilosophers[note]).filter(Boolean);

        if (philosophers.length < 3) {
            this.showTwoNoteDialogue(sortedNotes.slice(0, 2));
            return;
        }

        // Check if Arendt should appear
        const arendtKey = sortedNotes.join('_');
        const arendtAppears = GameData.arendtTriggers.threeNote.includes(arendtKey);

        // Try to get synthesis from Syntheses module
        let synthesis;
        if (typeof Syntheses !== 'undefined' && Syntheses.threeNote && Syntheses.threeNote[synthesisKey]) {
            synthesis = Syntheses.threeNote[synthesisKey];
        }

        // Unlock all philosophers
        philosophers.forEach(id => this.unlockPhilosopher(id));
        if (arendtAppears) {
            this.unlockPhilosopher('arendt');
        }

        // Add resonance for engaging with these philosophers
        philosophers.forEach(id => this.addResonance(id, 8));
        if (arendtAppears) {
            this.addResonance('arendt', 15); // Arendt gets extra for rare appearance
        }

        // Track this combination
        this.state.combinationsPlayed.add(synthesisKey);

        // Show philosophers
        const slots = ['left', 'center', 'right'];
        philosophers.forEach((id, i) => {
            this.showPhilosopher(id, slots[i]);
        });

        // Play chord chime
        Audio.playSFX('harmony-chime');

        // Build exchanges
        let exchanges = [];
        let title = 'Philosophical Triad';

        if (synthesis) {
            title = synthesis.title || title;
            if (synthesis.synthesis && synthesis.synthesis.exchanges) {
                exchanges = synthesis.synthesis.exchanges.map(ex => ({
                    speaker: ex.speaker,
                    text: ex.text
                }));
            }
            // Add Arendt entry if she appears
            if (arendtAppears && synthesis.synthesis && synthesis.synthesis.arendtEntry) {
                exchanges.push({
                    speaker: 'arendt',
                    text: synthesis.synthesis.arendtEntry.text + '\n\n' + synthesis.synthesis.arendtEntry.line
                });
            }
        } else {
            // Generate basic exchanges from philosopher quotes
            exchanges = philosophers.map(philId => {
                const phil = GameData.philosophers[philId];
                const quotes = GameData.quotes[philId];
                return {
                    speaker: philId,
                    text: quotes ? (quotes.default || Object.values(quotes)[0]) : phil.name + ' contemplates the matter.'
                };
            });

            if (arendtAppears) {
                exchanges.push({
                    speaker: 'arendt',
                    text: 'A new voice emerges from the discourse. Hannah Arendt speaks: "The danger lies not in any single position, but in the closure of political space itself."'
                });
            }
        }

        // Start with title, then auto-advance to first exchange
        this.showDialogue('~ ' + title + ' ~', 'Three philosophers engage in debate...');

        // Queue the exchanges
        this.state.dialogueQueue = exchanges;
        this.state.isDialogueActive = true;

        // If we have exchanges, show the continue button
        if (exchanges.length > 0) {
            this.elements.dialogueContinue.classList.remove('hidden');
        }
    },

    /**
     * Show four-note grand synthesis
     */
    showFourNoteSynthesis(noteLetters) {
        const sortedNotes = noteLetters.sort().slice(0, 4);
        const synthesisKey = 'quartet_' + sortedNotes.join('_');

        // Get philosophers
        const philosophers = sortedNotes.map(note => GameData.notePhilosophers[note]).filter(Boolean);

        if (philosophers.length < 4) {
            this.showThreeNoteSynthesis(sortedNotes.slice(0, 3));
            return;
        }

        // Check if Arendt should appear
        const arendtKey = sortedNotes.join('_');
        const arendtAppears = GameData.arendtTriggers.fourNote.includes(arendtKey);

        // Try to get synthesis from Syntheses module
        let synthesis;
        if (typeof Syntheses !== 'undefined' && Syntheses.fourNote && Syntheses.fourNote[synthesisKey]) {
            synthesis = Syntheses.fourNote[synthesisKey];
        }

        // Unlock all philosophers
        philosophers.forEach(id => this.unlockPhilosopher(id));
        if (arendtAppears) {
            this.unlockPhilosopher('arendt');
        }

        // Add resonance for engaging with these philosophers
        philosophers.forEach(id => this.addResonance(id, 10));
        if (arendtAppears) {
            this.addResonance('arendt', 15); // Arendt gets extra for rare appearance
        }

        // Track this combination
        this.state.combinationsPlayed.add(synthesisKey);

        // Show first three philosophers (we only have 3 slots)
        const slots = ['left', 'center', 'right'];
        philosophers.slice(0, 3).forEach((id, i) => {
            this.showPhilosopher(id, slots[i]);
        });

        // Play grand chord chime
        Audio.playSFX('harmony-chime');

        // Build exchanges
        let exchanges = [];
        let title = 'Grand Philosophical Quartet';

        if (synthesis) {
            title = synthesis.title || title;
            // Collect all movement exchanges
            if (synthesis.synthesis) {
                ['movement1', 'movement2', 'movement3'].forEach(mov => {
                    if (synthesis.synthesis[mov] && synthesis.synthesis[mov].exchanges) {
                        exchanges = exchanges.concat(synthesis.synthesis[mov].exchanges.map(ex => ({
                            speaker: ex.speaker,
                            text: ex.text
                        })));
                    }
                });
            }
            // Add Arendt entry if she appears
            if (arendtAppears && synthesis.synthesis && synthesis.synthesis.arendtEntry) {
                exchanges.push({
                    speaker: 'arendt',
                    text: synthesis.synthesis.arendtEntry.intro + '\n\n' + synthesis.synthesis.arendtEntry.text
                });
            }
        } else {
            // Generate basic exchanges
            exchanges = philosophers.map(philId => {
                const phil = GameData.philosophers[philId];
                const quotes = GameData.quotes[philId];
                return {
                    speaker: philId,
                    text: quotes ? (quotes.default || Object.values(quotes)[0]) : phil.name + ' joins the grand debate.'
                };
            });

            if (arendtAppears) {
                exchanges.push({
                    speaker: 'arendt',
                    text: 'Hannah Arendt appears, drawn by the convergence of voices. "When so many speak at once, we must ask: is this dialogue, or merely noise? True political action requires both speech and listening."'
                });
            }
        }

        // Start with title, then allow advancing to exchanges
        this.showDialogue('~ ' + title + ' ~', 'Four philosophers converge in grand debate...');

        // Queue the exchanges
        this.state.dialogueQueue = exchanges;
        this.state.isDialogueActive = true;

        // If we have exchanges, show the continue button
        if (exchanges.length > 0) {
            this.elements.dialogueContinue.classList.remove('hidden');
        }
    },

    /**
     * Legacy resonance (concept-based) - kept for backward compatibility
     */
    showLegacyResonance(concepts) {
        const conceptKey = concepts.sort().join('-');
        let resonance = GameData.resonances[conceptKey];

        if (!resonance) {
            const phils = concepts.map(c => GameData.conceptPhilosophers[c]).filter(Boolean);
            const uniquePhils = [...new Set(phils)].slice(0, 3);

            if (uniquePhils.length < 2) {
                this.showSingleKeyResponse({ concept: concepts[0] });
                return;
            }

            this.showTwoKeyDialogue(concepts.slice(0, 2));
            return;
        }

        resonance.philosophers.forEach(id => this.unlockPhilosopher(id));

        const slots = ['left', 'center', 'right'];
        resonance.philosophers.forEach((id, i) => {
            if (slots[i]) {
                this.showPhilosopher(id, slots[i]);
            }
        });

        Audio.playSFX('harmony-chime');

        const exchanges = resonance.positions.map(pos => ({
            speaker: pos.philosopher,
            text: pos.argument,
            outcome: pos.outcome
        }));

        this.showDialogue('~ ' + resonance.title + ' ~', resonance.description, false);

        this.state.dialogueQueue = exchanges;
        this.state.isDialogueActive = true;
        this.state.currentResonance = resonance;
    },

    /**
     * Show a philosopher portrait
     */
    showPhilosopher(philosopherId, position) {
        const philosopher = GameData.philosophers[philosopherId];
        if (!philosopher) return;

        const slot = this.elements['philosopher' + position.charAt(0).toUpperCase() + position.slice(1)];
        if (!slot) return;

        // Create portrait element
        slot.innerHTML = '';
        const portrait = document.createElement('div');
        portrait.className = `philosopher-portrait ${philosopherId}`;
        portrait.style.backgroundColor = philosopher.color;
        portrait.style.opacity = '0.8';
        portrait.style.borderRadius = '50%';
        portrait.style.boxShadow = `0 0 30px ${philosopher.color}`;

        // If we have an actual image, use it
        if (philosopher.portrait) {
            portrait.style.backgroundImage = `url(${philosopher.portrait})`;
        }

        slot.appendChild(portrait);
        slot.classList.add('visible');

        // Play appear sound
        Audio.playSFX('ghost-appear');
    },

    /**
     * Hide all philosopher portraits
     */
    hidePhilosophers() {
        ['Left', 'Center', 'Right'].forEach(pos => {
            const slot = this.elements['philosopher' + pos];
            if (slot) {
                slot.classList.remove('visible');
            }
        });
    },

    /**
     * Show dialogue box
     */
    showDialogue(speaker, text, canContinue = true) {
        this.state.isDialogueActive = true;

        // Update content
        this.elements.speakerName.textContent = speaker;
        this.elements.dialogueText.textContent = text;

        // Show/hide continue button
        this.elements.dialogueContinue.classList.toggle('hidden', !canContinue);
        this.elements.dialogueChoices.classList.add('hidden');

        // Show container
        this.elements.dialogueContainer.classList.remove('hidden');
    },

    /**
     * Show dialogue with choices
     */
    showDialogueWithChoices(choices) {
        this.elements.dialogueContinue.classList.add('hidden');
        this.elements.dialogueChoices.classList.remove('hidden');
        this.elements.dialogueChoices.innerHTML = '';

        choices.forEach((choice, index) => {
            const button = document.createElement('button');
            button.className = 'dialogue-choice';
            button.textContent = choice.text;
            button.addEventListener('click', () => this.selectChoice(choice, index));
            this.elements.dialogueChoices.appendChild(button);
        });
    },

    /**
     * Start a dialogue sequence
     */
    startDialogueSequence(exchanges) {
        this.state.dialogueQueue = [...exchanges];
        this.state.currentExchange = 0;
        this.state.isDialogueActive = true;
        this.advanceDialogue();
    },

    /**
     * Advance to next dialogue in sequence
     */
    advanceDialogue() {
        if (this.state.dialogueQueue.length === 0) {
            // Check if this is a resonance with choices
            if (this.state.currentResonance) {
                this.showResonanceChoices();
                return;
            }

            // End dialogue
            this.hideDialogue();
            return;
        }

        const exchange = this.state.dialogueQueue.shift();
        const philosopher = GameData.philosophers[exchange.speaker];

        if (philosopher) {
            this.showDialogue(philosopher.name, exchange.text);

            // Store outcome if present
            if (exchange.outcome) {
                exchange._outcome = exchange.outcome;
            }
        }
    },

    /**
     * Show resonance choice buttons
     */
    showResonanceChoices() {
        const resonance = this.state.currentResonance;
        if (!resonance) return;

        this.elements.speakerName.textContent = 'Choose Your Position';
        this.elements.dialogueText.textContent = 'Whose argument resonates with you?';

        const choices = resonance.positions.map(pos => {
            const philosopher = GameData.philosophers[pos.philosopher];
            return {
                text: `Side with ${philosopher.name}`,
                philosopher: pos.philosopher,
                outcome: pos.outcome
            };
        });

        this.showDialogueWithChoices(choices);
    },

    /**
     * Handle choice selection
     */
    selectChoice(choice, index) {
        // Record choice
        this.state.choices.push({
            resonance: this.state.currentResonance?.title,
            choice: choice.philosopher,
            outcome: choice.outcome
        });

        // Apply outcome to harmony balance
        if (choice.outcome) {
            const shift = (choice.outcome.freedom || 0) * 5 - (choice.outcome.order || 0) * 5;
            this.adjustHarmony(shift);
        }

        // Play feedback sound
        Audio.playSFX('harmony-chime');

        // Clear resonance state
        this.state.currentResonance = null;

        // Hide dialogue
        this.hideDialogue();

        // Check for game end
        this.checkGameEnd();
    },

    /**
     * Hide dialogue box
     */
    hideDialogue() {
        this.elements.dialogueContainer.classList.add('hidden');
        this.state.isDialogueActive = false;
        this.state.dialogueQueue = [];
    },

    /**
     * Unlock a philosopher
     */
    unlockPhilosopher(philosopherId) {
        if (!this.state.philosophersUnlocked.has(philosopherId)) {
            this.state.philosophersUnlocked.add(philosopherId);
            GameData.philosophers[philosopherId].unlocked = true;
            this.updateUI();
            this.saveState();
        }
    },

    /**
     * Add resonance to a philosopher
     * This is the core mechanic - every engagement increases resonance
     */
    addResonance(philosopherId, amount) {
        if (!this.state.resonance.hasOwnProperty(philosopherId)) return;

        // Increase resonance (max 100)
        this.state.resonance[philosopherId] = Math.min(100, this.state.resonance[philosopherId] + amount);

        // Update the UI
        this.updateResonanceDisplay();
        this.saveState();

        // Check for ending conditions
        this.checkGameEnd();
    },

    /**
     * Get the top resonating philosophers
     */
    getTopResonances(count = 3) {
        const sorted = Object.entries(this.state.resonance)
            .filter(([id, val]) => val > 0)
            .sort((a, b) => b[1] - a[1])
            .slice(0, count);
        return sorted;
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

            html += `
                <div class="resonance-bar-container">
                    <div class="resonance-bar-label">${philosopher.name}</div>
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
        // Update unlocked count
        if (this.elements.unlockedCount) {
            this.elements.unlockedCount.textContent = this.state.philosophersUnlocked.size;
        }

        // Update resonance display
        this.updateResonanceDisplay();
    },

    /**
     * Check if game should end
     */
    checkGameEnd() {
        // Count philosophers with meaningful resonance (> 30)
        const meaningfulConnections = Object.values(this.state.resonance)
            .filter(val => val >= 30).length;

        // End when at least 3 meaningful connections and 15+ unique combinations played
        if (meaningfulConnections >= 3 && this.state.combinationsPlayed.size >= 15) {
            setTimeout(() => this.triggerEnding(), 1000);
        }
    },

    /**
     * Trigger the ending sequence
     */
    triggerEnding() {
        // Find the philosopher(s) with highest resonance
        const topResonances = this.getTopResonances(3);

        if (topResonances.length === 0) {
            return; // Shouldn't happen, but safety check
        }

        const [topPhilId, topValue] = topResonances[0];
        const topPhilosopher = GameData.philosophers[topPhilId];

        // Determine ending type based on dominant philosopher
        let endingType;
        if (topPhilId === 'hobbes' || topPhilId === 'marx') {
            endingType = 'order';
        } else if (topPhilId === 'locke' || topPhilId === 'mill' || topPhilId === 'voltaire') {
            endingType = 'freedom';
        } else if (topPhilId === 'arendt') {
            endingType = 'witness'; // Special Arendt ending
        } else {
            endingType = 'balance';
        }

        // Get base ending, with fallback
        let ending = GameData.endings[endingType] || GameData.endings['balance'];

        // Create personalized ending text
        const topNames = topResonances.map(([id]) => GameData.philosophers[id]?.name || id).join(', ');

        // Update ending screen
        this.elements.endingTitle.textContent = ending.title;
        this.elements.endingText.textContent = ending.text;

        // Add resonance summary
        let summaryHtml = `<em>${ending.philosophyQuote}</em>`;
        summaryHtml += `<div class="ending-resonance">`;
        summaryHtml += `<p>Your strongest connections: <strong>${topNames}</strong></p>`;
        summaryHtml += `<p>Unique dialogues discovered: <strong>${this.state.combinationsPlayed.size}</strong></p>`;
        summaryHtml += `</div>`;
        this.elements.endingPhilosophy.innerHTML = summaryHtml;

        // Show ending
        this.hidePhilosophers();
        Audio.stopAll();
        Audio.playSFX('harmony-chime');
        this.showScreen('ending');

        // Clear saved state
        this.clearState();
    },

    /**
     * Open the Philosopher Codex
     */
    openCodex() {
        Audio.playSFX('page-turn');
        this.state.codexOpen = true;
        this.renderCodexGrid();
        this.elements.codexModal.classList.remove('hidden');
        this.elements.codexDetail.classList.add('hidden');
    },

    /**
     * Close the Codex
     */
    closeCodex() {
        this.state.codexOpen = false;
        this.elements.codexModal.classList.add('hidden');
    },

    /**
     * Show the Codex grid (from detail view)
     */
    showCodexGrid() {
        this.elements.codexDetail.classList.add('hidden');
        this.elements.codexGrid.classList.remove('hidden');
    },

    /**
     * Render the Codex grid of philosopher cards
     */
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

            html += `
                <div class="codex-card ${isUnlocked ? 'unlocked' : 'locked'}"
                     data-philosopher="${id}"
                     style="--phil-color: ${color}">
                    <div class="codex-card-portrait">
                        ${isUnlocked ? philosopher.name.charAt(0) : '?'}
                    </div>
                    <div class="codex-card-name">
                        ${isUnlocked ? philosopher.name : 'Unknown'}
                    </div>
                    <div class="codex-card-resonance">
                        ${isUnlocked ? `Resonance: ${Math.round(resonance)}` : 'Play to discover'}
                    </div>
                </div>
            `;
        });

        grid.innerHTML = html;

        // Add click handlers
        grid.querySelectorAll('.codex-card.unlocked').forEach(card => {
            card.addEventListener('click', () => {
                this.showCodexDetail(card.dataset.philosopher);
            });
        });
    },

    /**
     * Show detailed view for a philosopher
     */
    showCodexDetail(philosopherId) {
        const philosopher = GameData.philosophers[philosopherId];
        if (!philosopher) return;

        const resonance = this.state.resonance[philosopherId] || 0;
        const color = philosopher.color || '#D4A574';

        // Get note key for this philosopher
        let noteKey = '';
        for (const [note, id] of Object.entries(GameData.notePhilosophers)) {
            if (id === philosopherId) {
                noteKey = note;
                break;
            }
        }

        // Build detail content
        let html = `
            <div class="codex-detail-header" style="--phil-color: ${color}">
                <div class="codex-detail-portrait">${philosopher.name.charAt(0)}</div>
                <div class="codex-detail-info">
                    <h3>${philosopher.name}</h3>
                    <p class="codex-detail-key">Key: ${noteKey}</p>
                    <p class="codex-detail-resonance">Resonance: ${Math.round(resonance)}</p>
                </div>
            </div>
            <div class="codex-detail-body">
        `;

        // Basic info (always shown)
        const codexEntry = GameData.philosopherCodex?.[philosopherId];
        if (codexEntry) {
            html += `<div class="codex-section">
                <h4>Philosophy</h4>
                <p>${codexEntry.basic}</p>
            </div>`;

            // Insights (shown at resonance > 25)
            if (resonance >= 25 && codexEntry.insight) {
                html += `<div class="codex-section">
                    <h4>Insight</h4>
                    <p>${codexEntry.insight}</p>
                </div>`;
            }

            // Deep knowledge (shown at resonance > 50)
            if (resonance >= 50 && codexEntry.deep) {
                html += `<div class="codex-section">
                    <h4>Deep Connection</h4>
                    <p>${codexEntry.deep}</p>
                </div>`;
            }

            // Hint about combinations
            if (codexEntry.hint) {
                html += `<div class="codex-section codex-hint">
                    <h4>Synthesis Hint</h4>
                    <p>${codexEntry.hint}</p>
                </div>`;
            }
        } else {
            // Fallback if no codex entry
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

    /**
     * Save game state to localStorage
     */
    saveState() {
        const saveData = {
            philosophersUnlocked: Array.from(this.state.philosophersUnlocked),
            resonance: this.state.resonance,
            combinationsPlayed: Array.from(this.state.combinationsPlayed),
            currentNoteIndex: this.state.currentNoteIndex,
            choices: this.state.choices,
        };
        localStorage.setItem('mellotronSave', JSON.stringify(saveData));
    },

    /**
     * Load game state from localStorage
     */
    loadState() {
        try {
            const saveData = JSON.parse(localStorage.getItem('mellotronSave'));
            if (saveData) {
                this.state.philosophersUnlocked = new Set(saveData.philosophersUnlocked || []);
                this.state.resonance = saveData.resonance || this.state.resonance;
                this.state.combinationsPlayed = new Set(saveData.combinationsPlayed || []);
                this.state.currentNoteIndex = saveData.currentNoteIndex ?? 0;
                this.state.choices = saveData.choices || [];

                // Update GameData with unlocked state
                this.state.philosophersUnlocked.forEach(id => {
                    if (GameData.philosophers[id]) {
                        GameData.philosophers[id].unlocked = true;
                    }
                });

                this.updateUI();
            }
        } catch (e) {
            console.log('No saved state found');
        }
    },

    /**
     * Clear saved state
     */
    clearState() {
        localStorage.removeItem('mellotronSave');
    }
};

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Game.init();
});
