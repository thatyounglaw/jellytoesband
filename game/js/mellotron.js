/**
 * MELLOTRON KEYBOARD RENDERER
 * Handles the visual rendering and interaction of the Mellotron keyboard
 */

const Mellotron = {
    canvas: null,
    ctx: null,
    keys: [],
    pressedKeys: new Set(),
    hoverKey: null,

    // Animation state (reels spin + tape lamps pulse while keys are held)
    animating: false,
    reelAngle: 0,
    lampPhase: 0,
    lastFrameTime: 0,
    reducedMotion: false,

    // Keys the machine is haunting (idle self-play highlights)
    hauntedKeys: new Set(),
    hauntTimeout: null,

    // Mellotron dimensions - sized to fit 30 keys (18 white + 12 black)
    config: {
        width: 600,
        height: 320,
        keyboardY: 180,
        whiteKeyWidth: 28,
        whiteKeyHeight: 120,
        blackKeyWidth: 18,
        blackKeyHeight: 75,
        numOctaves: 2.5, // C3 to F5 (roughly 30 keys)
        startNote: 48, // C3 in MIDI
    },

    // Wood and aesthetic colors — deeper shadows for the dark stage
    colors: {
        woodDark: '#3E2D20',
        woodMid: '#5E4836',
        woodLight: '#7E644A',
        woodHighlight: '#96785C',
        cream: '#F5F0E1',
        ivory: '#FFFFF0',
        ivoryPressed: '#E8E0C8',
        ebony: '#1A1A1A',
        ebonyPressed: '#333333',
        gold: '#D4A574',
        goldDark: '#B8864A',
        shadow: '#241A12',
        rimLight: 'rgba(248, 244, 235, 0.18)',
        glow: 'rgba(212, 165, 116, 0.6)',
    },

    /**
     * Initialize the Mellotron
     */
    init() {
        this.canvas = document.getElementById('mellotron-canvas');
        if (!this.canvas) {
            console.error('Mellotron canvas not found');
            return;
        }

        this.ctx = this.canvas.getContext('2d');
        this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
        this.setupCanvas();
        this.generateKeys();
        this.setupEventListeners();
        this.render();
    },

    /**
     * Run the reel/lamp animation only while keys are held
     */
    startAnimation() {
        if (this.animating || this.reducedMotion) return;
        this.animating = true;
        this.lastFrameTime = 0;
        requestAnimationFrame(ts => this.animate(ts));
    },

    stopAnimation() {
        this.animating = false;
        this.render();
    },

    animate(ts) {
        if (!this.animating) return;
        const dt = this.lastFrameTime ? Math.min(0.05, (ts - this.lastFrameTime) / 1000) : 0;
        this.lastFrameTime = ts;
        this.reelAngle += dt * 1.6;
        this.lampPhase += dt * 4.5;
        this.render();
        requestAnimationFrame(t => this.animate(t));
    },

    /**
     * The machine plays itself: shimmer the mid-octave keys of a chord
     * nobody has discovered yet
     */
    hauntLetters(letters, duration) {
        this.hauntedKeys = new Set(
            this.keys
                .filter(k => !k.isBlack && k.octaveLevel === 'mid' && letters.includes(k.noteLetter))
                .map(k => k.index)
        );
        this.startAnimation();
        this.render();

        if (this.hauntTimeout) clearTimeout(this.hauntTimeout);
        this.hauntTimeout = setTimeout(() => {
            this.hauntedKeys.clear();
            if (this.pressedKeys.size === 0) {
                this.stopAnimation();
            }
            this.render();
        }, duration);
    },

    /**
     * Setup canvas dimensions
     */
    setupCanvas() {
        // Set actual size in memory
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = this.config.width * dpr;
        this.canvas.height = this.config.height * dpr;

        // Scale canvas for retina
        this.ctx.scale(dpr, dpr);

        // Set display size
        this.canvas.style.width = this.config.width + 'px';
        this.canvas.style.height = this.config.height + 'px';
    },

    /**
     * Generate key data for the keyboard
     */
    generateKeys() {
        this.keys = [];

        // Piano key pattern: W B W B W W B W B W B W (C D E F G A B)
        const pattern = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0]; // 0 = white, 1 = black
        const whiteKeyOffsets = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6]; // Which white key each note falls on

        // Start position for keyboard (centered in smaller body)
        const startX = 40;
        let whiteKeyIndex = 0;

        // Generate 30 keys (C3 to F5)
        for (let i = 0; i < 30; i++) {
            const noteInOctave = i % 12;
            const isBlack = pattern[noteInOctave] === 1;
            const midiNote = this.config.startNote + i;

            // Calculate position
            const octaveOffset = Math.floor(i / 12) * 7 * this.config.whiteKeyWidth;

            let x, y, width, height;

            if (isBlack) {
                // Black key position (between white keys)
                const whiteKeyPos = whiteKeyOffsets[noteInOctave];
                x = startX + octaveOffset + (whiteKeyPos + 1) * this.config.whiteKeyWidth - this.config.blackKeyWidth / 2;
                y = this.config.keyboardY;
                width = this.config.blackKeyWidth;
                height = this.config.blackKeyHeight;
            } else {
                x = startX + octaveOffset + whiteKeyOffsets[noteInOctave] * this.config.whiteKeyWidth;
                y = this.config.keyboardY;
                width = this.config.whiteKeyWidth;
                height = this.config.whiteKeyHeight;
                whiteKeyIndex++;
            }

            const noteName = this.midiToNoteName(midiNote);
            const noteLetter = this.getNoteLetterFromMidi(midiNote);
            const octaveLevel = this.getOctaveLevel(midiNote);

            this.keys.push({
                index: i,
                midiNote: midiNote,
                noteName: noteName,
                noteLetter: noteLetter,       // Just the letter (C, D, E, etc.) - no sharps/flats
                octaveLevel: octaveLevel,     // 'low', 'mid', or 'high'
                isBlack: isBlack,
                x: x,
                y: y,
                width: width,
                height: height,
                pressed: false,
            });
        }

        // Sort so white keys are rendered first, then black keys on top
        this.keys.sort((a, b) => a.isBlack - b.isBlack);
    },

    /**
     * Convert MIDI note to note name
     */
    midiToNoteName(midi) {
        const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
        const octave = Math.floor(midi / 12) - 1;
        const note = notes[midi % 12];
        return note + octave;
    },

    /**
     * Get just the note letter from MIDI (C, D, E, F, G, A, B - no sharps)
     * Returns null for black keys (sharps/flats)
     */
    getNoteLetterFromMidi(midi) {
        const noteIndex = midi % 12;
        // White keys only: C=0, D=2, E=4, F=5, G=7, A=9, B=11
        const whiteKeyMap = {
            0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B'
        };
        return whiteKeyMap[noteIndex] || null; // null for black keys
    },

    /**
     * Get the octave level for philosophical quote selection
     * @returns 'low', 'mid', or 'high'
     */
    getOctaveLevel(midi) {
        // C3 = 48, C4 = 60, C5 = 72
        if (midi < 60) return 'low';   // C3-B3: foundational, darker quotes
        if (midi < 72) return 'mid';   // C4-B4: core philosophical positions
        return 'high';                  // C5+: urgent, climactic statements
    },

    /**
     * Which Mellotron voice a key speaks with — each philosopher has
     * their own instrument; black keys sing as strings.
     */
    getInstrumentForKey(key) {
        const philosopherId = this.getPhilosopherForKey(key);
        if (philosopherId && typeof GameData !== 'undefined') {
            return GameData.philosophers[philosopherId]?.instrument || 'strings';
        }
        return 'strings';
    },

    /**
     * Get the philosopher color for a key based on its note letter
     * Returns the ghost color of the philosopher mapped to this note
     * Black keys return null (no philosopher mapping)
     */
    getPhilosopherColorForKey(key) {
        if (!key) return null;

        // Check if GameData is available
        if (typeof GameData === 'undefined') return null;

        // Black keys don't have philosopher mappings
        if (key.isBlack || !key.noteLetter) return null;

        // Get the philosopher associated with this note letter
        const philosopherId = GameData.notePhilosophers[key.noteLetter];
        if (!philosopherId) return null;

        // Get the philosopher's color
        const philosopher = GameData.philosophers[philosopherId];
        if (!philosopher) return null;

        return philosopher.color;
    },

    /**
     * Get the philosopher ID for a key based on its note letter
     * @returns philosopher ID or null for black keys
     */
    getPhilosopherForKey(key) {
        if (!key || key.isBlack || !key.noteLetter) return null;
        if (typeof GameData === 'undefined') return null;
        return GameData.notePhilosophers[key.noteLetter] || null;
    },

    /**
     * Setup mouse and touch event listeners
     */
    setupEventListeners() {
        // Mouse events
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mouseleave', () => this.handleMouseLeave());

        // Touch events
        this.canvas.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: false });
        this.canvas.addEventListener('touchend', (e) => this.handleTouchEnd(e));
        this.canvas.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });

        // Keyboard events (computer keyboard to mellotron mapping).
        // Keys latch on keydown, same as clicking — press again to lift.
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
    },

    /**
     * Get mouse position relative to canvas
     */
    getMousePos(e) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.config.width / rect.width;
        const scaleY = this.config.height / rect.height;
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        };
    },

    /**
     * Find which key is at a position
     */
    getKeyAtPosition(x, y) {
        // Check black keys first (they're on top)
        for (let i = this.keys.length - 1; i >= 0; i--) {
            const key = this.keys[i];
            if (x >= key.x && x <= key.x + key.width &&
                y >= key.y && y <= key.y + key.height) {
                return key;
            }
        }
        return null;
    },

    /**
     * Handle mouse down - toggle behavior (click to play, click again to stop)
     */
    handleMouseDown(e) {
        const pos = this.getMousePos(e);
        const key = this.getKeyAtPosition(pos.x, pos.y);

        if (key) {
            // Toggle behavior: if already pressed, release it; otherwise press it
            if (key.pressed) {
                this.releaseKey(key);
            } else {
                this.pressKey(key);
            }
        }
    },

    /**
     * Handle mouse up - no action needed for toggle behavior
     */
    handleMouseUp(e) {
        // Keys stay pressed until clicked again (toggle behavior)
        // No auto-release on mouse up
    },

    /**
     * Handle mouse move
     */
    handleMouseMove(e) {
        const pos = this.getMousePos(e);
        const key = this.getKeyAtPosition(pos.x, pos.y);

        if (key !== this.hoverKey) {
            this.hoverKey = key;
            this.render();
        }
    },

    /**
     * Handle mouse leave
     */
    handleMouseLeave() {
        this.hoverKey = null;
        this.render();
    },

    /**
     * Handle touch start - toggle behavior (tap to play, tap again to stop)
     */
    handleTouchStart(e) {
        e.preventDefault();
        for (const touch of e.changedTouches) {
            const pos = this.getTouchPos(touch);
            const key = this.getKeyAtPosition(pos.x, pos.y);
            if (key) {
                // Toggle behavior: if already pressed, release it; otherwise press it
                if (key.pressed) {
                    this.releaseKey(key);
                } else {
                    this.pressKey(key);
                }
            }
        }
    },

    /**
     * Handle touch end - no action needed for toggle behavior
     */
    handleTouchEnd(e) {
        // Keys stay pressed until tapped again (toggle behavior)
        // No auto-release on touch end
    },

    /**
     * Handle touch move
     */
    handleTouchMove(e) {
        e.preventDefault();
    },

    /**
     * Get touch position relative to canvas
     */
    getTouchPos(touch) {
        const rect = this.canvas.getBoundingClientRect();
        const scaleX = this.config.width / rect.width;
        const scaleY = this.config.height / rect.height;
        return {
            x: (touch.clientX - rect.left) * scaleX,
            y: (touch.clientY - rect.top) * scaleY
        };
    },

    /**
     * Handle keyboard key down (QWERTY to piano mapping)
     */
    handleKeyDown(e) {
        if (e.repeat) return;

        const keyMap = {
            // Lower row - white keys
            'z': 0, 'x': 2, 'c': 4, 'v': 5, 'b': 7, 'n': 9, 'm': 11, ',': 12,
            // Upper row - black keys
            's': 1, 'd': 3, 'g': 6, 'h': 8, 'j': 10, 'l': 13,
            // QWERTY row - next octave
            'q': 12, 'w': 14, 'e': 16, 'r': 17, 't': 19, 'y': 21, 'u': 23, 'i': 24,
            '2': 13, '3': 15, '5': 18, '6': 20, '7': 22, '9': 25
        };

        const keyIndex = keyMap[e.key.toLowerCase()];
        if (keyIndex !== undefined && keyIndex < this.keys.length) {
            const key = this.keys.find(k => k.index === keyIndex);
            if (key) {
                // Toggle-latch, same as mouse/touch
                if (key.pressed) {
                    this.releaseKey(key);
                } else {
                    this.pressKey(key);
                }
            }
        }
    },

    /**
     * Press a key
     */
    pressKey(key) {
        if (this.pressedKeys.has(key.index)) return;

        key.pressed = true;
        this.pressedKeys.add(key.index);
        this.render();

        // Trigger audio and game logic
        if (typeof AudioEngine !== 'undefined' && AudioEngine.playNote) {
            AudioEngine.playNote(key.midiNote, this.getInstrumentForKey(key));
        }

        if (typeof Game !== 'undefined' && Game.onKeyPress) {
            Game.onKeyPress(key);
        }

        // Add glow to container; wake the reels
        document.getElementById('mellotron-container')?.classList.add('active');
        this.startAnimation();
    },

    /**
     * Release a key
     */
    releaseKey(key) {
        if (!this.pressedKeys.has(key.index)) return;

        key.pressed = false;
        this.pressedKeys.delete(key.index);
        this.render();

        // Stop audio
        if (typeof AudioEngine !== 'undefined' && AudioEngine.stopNote) {
            AudioEngine.stopNote(key.midiNote);
        }

        if (typeof Game !== 'undefined' && Game.onKeyRelease) {
            Game.onKeyRelease(key);
        }

        // Remove glow if no keys pressed; let the reels rest
        if (this.pressedKeys.size === 0) {
            document.getElementById('mellotron-container')?.classList.remove('active');
            this.stopAnimation();
        }
    },

    /**
     * Release every latched key
     */
    releaseAll() {
        this.getPressedKeys().forEach(key => this.releaseKey(key));
    },

    /**
     * Get currently pressed keys
     */
    getPressedKeys() {
        return Array.from(this.pressedKeys).map(index =>
            this.keys.find(k => k.index === index)
        ).filter(Boolean);
    },

    /**
     * Render the Mellotron
     */
    render() {
        const ctx = this.ctx;
        const { width, height } = this.config;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw Mellotron body
        this.drawBody();

        // Draw keys
        this.drawKeys();

        // Draw decorative elements
        this.drawDecorations();
    },

    /**
     * Draw the Mellotron body/case
     */
    drawBody() {
        const ctx = this.ctx;
        const { width, height } = this.config;

        // Main body
        const bodyGradient = ctx.createLinearGradient(0, 0, 0, height);
        bodyGradient.addColorStop(0, this.colors.woodLight);
        bodyGradient.addColorStop(0.3, this.colors.woodMid);
        bodyGradient.addColorStop(0.7, this.colors.woodDark);
        bodyGradient.addColorStop(1, this.colors.shadow);

        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.roundRect(10, 10, width - 20, height - 20, 15);
        ctx.fill();

        // Rim light: the stage light catching the top edge of the case
        ctx.strokeStyle = this.colors.rimLight;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(26, 11);
        ctx.lineTo(width - 26, 11);
        ctx.stroke();

        // Top panel (where tape mechanisms would be)
        const topGradient = ctx.createLinearGradient(0, 20, 0, 160);
        topGradient.addColorStop(0, this.colors.woodDark);
        topGradient.addColorStop(1, this.colors.shadow);

        ctx.fillStyle = topGradient;
        ctx.beginPath();
        ctx.roundRect(30, 30, width - 60, 140, 8);
        ctx.fill();

        // Control panel strip
        ctx.fillStyle = this.colors.goldDark;
        ctx.fillRect(30, 155, width - 60, 15);

        // Mellotron logo area
        ctx.fillStyle = this.colors.gold;
        ctx.font = 'italic 24px "Playfair Display", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('MELLOTRON', width / 2, 100);

        ctx.font = '12px "Special Elite", monospace';
        ctx.fillStyle = this.colors.woodHighlight;
        ctx.fillText('M400', width / 2, 120);
    },

    /**
     * Draw all keys
     */
    drawKeys() {
        const ctx = this.ctx;

        // Draw white keys first
        this.keys.filter(k => !k.isBlack).forEach(key => this.drawKey(key));

        // Then black keys on top
        this.keys.filter(k => k.isBlack).forEach(key => this.drawKey(key));
    },

    /**
     * Draw a single key
     */
    drawKey(key) {
        const ctx = this.ctx;
        const isHovered = this.hoverKey === key;

        // Get philosopher color for hover hint
        const philosopherColor = this.getPhilosopherColorForKey(key);

        if (key.isBlack) {
            // Black key
            const gradient = ctx.createLinearGradient(key.x, key.y, key.x, key.y + key.height);

            if (key.pressed) {
                gradient.addColorStop(0, this.colors.ebonyPressed);
                gradient.addColorStop(1, '#444444');
            } else {
                gradient.addColorStop(0, '#2A2A2A');
                gradient.addColorStop(0.8, this.colors.ebony);
                gradient.addColorStop(1, '#0A0A0A');
            }

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(key.x, key.y + (key.pressed ? 3 : 0), key.width, key.height - (key.pressed ? 3 : 0), [0, 0, 3, 3]);
            ctx.fill();

            // Philosopher-colored hover glow for black keys
            if (isHovered && !key.pressed) {
                if (philosopherColor) {
                    // Subtle colored glow on top of black key
                    ctx.save();
                    ctx.shadowColor = philosopherColor;
                    ctx.shadowBlur = 12;
                    ctx.fillStyle = this.hexToRgba(philosopherColor, 0.25);
                    ctx.beginPath();
                    ctx.roundRect(key.x, key.y, key.width, key.height, [0, 0, 3, 3]);
                    ctx.fill();
                    ctx.restore();
                } else {
                    // Fallback to default highlight
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
                    ctx.fillRect(key.x + 2, key.y + 2, key.width - 4, 20);
                }
            }

        } else {
            // White key
            const gradient = ctx.createLinearGradient(key.x, key.y, key.x, key.y + key.height);

            if (key.pressed) {
                gradient.addColorStop(0, this.colors.ivoryPressed);
                gradient.addColorStop(1, '#D0C8B0');
            } else {
                gradient.addColorStop(0, this.colors.ivory);
                gradient.addColorStop(0.9, this.colors.cream);
                gradient.addColorStop(1, '#D8D0C0');
            }

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.roundRect(key.x, key.y + (key.pressed ? 3 : 0), key.width - 1, key.height - (key.pressed ? 3 : 0), [0, 0, 4, 4]);
            ctx.fill();

            // Key border
            ctx.strokeStyle = '#B0A890';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Philosopher-colored hover glow for white keys
            if (isHovered && !key.pressed) {
                if (philosopherColor) {
                    // Subtle colored glow
                    ctx.save();
                    ctx.shadowColor = philosopherColor;
                    ctx.shadowBlur = 15;
                    ctx.fillStyle = this.hexToRgba(philosopherColor, 0.3);
                    ctx.beginPath();
                    ctx.roundRect(key.x, key.y, key.width - 1, key.height, [0, 0, 4, 4]);
                    ctx.fill();
                    ctx.restore();
                } else {
                    // Fallback to default amber glow
                    ctx.fillStyle = 'rgba(212, 165, 116, 0.2)';
                    ctx.fill();
                }
            }
        }

        // Haunted shimmer: the machine hinting at an unplayed chord
        if (!key.pressed && this.hauntedKeys.has(key.index)) {
            const hauntColor = philosopherColor || this.colors.gold;
            const alpha = this.reducedMotion
                ? 0.2
                : Math.max(0.06, 0.15 + 0.12 * Math.sin(this.lampPhase * 0.8 + key.index));
            ctx.save();
            ctx.shadowColor = hauntColor;
            ctx.shadowBlur = 14;
            ctx.fillStyle = this.hexToRgba(hauntColor, alpha);
            ctx.beginPath();
            ctx.roundRect(key.x, key.y, key.width - 1, key.height, [0, 0, 4, 4]);
            ctx.fill();
            ctx.restore();
        }

        // The Eighth Key: once Arendt is found, the highest black key is hers
        if (key.midiNote === 75 && !key.pressed &&
            typeof GameData !== 'undefined' && GameData.philosophers.arendt?.unlocked) {
            const glow = this.reducedMotion ? 0.5 : 0.35 + 0.25 * Math.sin(this.lampPhase * 0.6);
            ctx.save();
            ctx.shadowColor = '#E8E8F0';
            ctx.shadowBlur = 9;
            ctx.fillStyle = `rgba(232, 232, 240, ${Math.max(0.15, glow)})`;
            ctx.beginPath();
            ctx.arc(key.x + key.width / 2, key.y - 6, 2.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }

        // Pressed glow effect (use philosopher color if available)
        if (key.pressed) {
            const glowColor = philosopherColor || this.colors.glow;
            ctx.save();
            ctx.shadowColor = glowColor;
            ctx.shadowBlur = 15;
            ctx.fillStyle = philosopherColor ? this.hexToRgba(philosopherColor, 0.35) : 'rgba(212, 165, 116, 0.3)';
            ctx.beginPath();
            ctx.roundRect(key.x - 2, key.y - 2, key.width + 4, key.height + 4, 4);
            ctx.fill();
            ctx.restore();

            // Tape lamp: a pulsing indicator above the latched key so
            // "this key is still held" is always visible
            const lampColor = philosopherColor || this.colors.gold;
            const pulse = this.reducedMotion ? 0.85 : 0.65 + 0.35 * Math.sin(this.lampPhase + key.index);
            const lampX = key.x + key.width / 2;
            const lampY = key.y - 7;
            ctx.save();
            ctx.shadowColor = lampColor;
            ctx.shadowBlur = 10 * pulse;
            ctx.fillStyle = this.hexToRgba(lampColor, Math.min(1, 0.55 + 0.45 * pulse));
            ctx.beginPath();
            ctx.arc(lampX, lampY, 2.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    },

    /**
     * Convert hex color to rgba string
     */
    hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    },

    /**
     * Draw decorative elements
     */
    drawDecorations() {
        const ctx = this.ctx;
        const { width, height } = this.config;

        // Key-bed shadow: the case overhang darkens the tops of the keys
        const bedShadow = ctx.createLinearGradient(0, this.config.keyboardY, 0, this.config.keyboardY + 14);
        bedShadow.addColorStop(0, 'rgba(0, 0, 0, 0.4)');
        bedShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = bedShadow;
        ctx.fillRect(28, this.config.keyboardY, width - 56, 14);

        // Tape reel indicators (decorative circles)
        const reelY = 70;
        const reelRadius = 25;

        [width * 0.25, width * 0.75].forEach((reelX, r) => {
            // Outer ring
            ctx.beginPath();
            ctx.arc(reelX, reelY, reelRadius, 0, Math.PI * 2);
            ctx.strokeStyle = this.colors.gold;
            ctx.lineWidth = 2;
            ctx.stroke();

            // Inner circle
            ctx.beginPath();
            ctx.arc(reelX, reelY, reelRadius - 8, 0, Math.PI * 2);
            ctx.fillStyle = this.colors.shadow;
            ctx.fill();
            ctx.strokeStyle = this.colors.goldDark;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Spokes — they turn while the tapes play
            const spin = this.reelAngle * (r === 0 ? 1 : 1.18);
            ctx.save();
            ctx.strokeStyle = this.hexToRgba(this.colors.goldDark, 0.85);
            ctx.lineWidth = 1.5;
            for (let s = 0; s < 3; s++) {
                const angle = spin + (s * Math.PI * 2) / 3;
                ctx.beginPath();
                ctx.moveTo(reelX + Math.cos(angle) * 4, reelY + Math.sin(angle) * 4);
                ctx.lineTo(reelX + Math.cos(angle) * (reelRadius - 9), reelY + Math.sin(angle) * (reelRadius - 9));
                ctx.stroke();
            }
            ctx.restore();

            // Center hub
            ctx.beginPath();
            ctx.arc(reelX, reelY, 5, 0, Math.PI * 2);
            ctx.fillStyle = this.colors.gold;
            ctx.fill();
        });

        // Small indicator lights
        const lights = [
            { x: width * 0.4, color: '#44AA44' },
            { x: width * 0.5, color: '#AAAA44' },
            { x: width * 0.6, color: '#AA4444' }
        ];

        lights.forEach(light => {
            ctx.beginPath();
            ctx.arc(light.x, 140, 4, 0, Math.PI * 2);
            ctx.fillStyle = light.color;
            ctx.fill();

            // Glow
            ctx.shadowColor = light.color;
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
        });
    }
};

// RoundRect polyfill for older browsers
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, radii) {
        if (typeof radii === 'number') {
            radii = [radii, radii, radii, radii];
        }
        const [tl, tr, br, bl] = radii;
        this.moveTo(x + tl, y);
        this.lineTo(x + w - tr, y);
        this.quadraticCurveTo(x + w, y, x + w, y + tr);
        this.lineTo(x + w, y + h - br);
        this.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
        this.lineTo(x + bl, y + h);
        this.quadraticCurveTo(x, y + h, x, y + h - bl);
        this.lineTo(x, y + tl);
        this.quadraticCurveTo(x, y, x + tl, y);
        this.closePath();
    };
}
