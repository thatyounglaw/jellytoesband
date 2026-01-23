/**
 * CHORD DETECTION MODULE
 * Analyzes note combinations and identifies chord types
 */

const ChordDetection = {
    // Note values for interval calculation (C = 0, C# = 1, etc.)
    noteValues: {
        'C': 0, 'C#': 1, 'Db': 1,
        'D': 2, 'D#': 3, 'Eb': 3,
        'E': 4,
        'F': 5, 'F#': 6, 'Gb': 6,
        'G': 7, 'G#': 8, 'Ab': 8,
        'A': 9, 'A#': 10, 'Bb': 10,
        'B': 11
    },

    // Interval names for reference
    intervals: {
        0: 'unison',
        1: 'minor 2nd',
        2: 'major 2nd',
        3: 'minor 3rd',
        4: 'major 3rd',
        5: 'perfect 4th',
        6: 'tritone',
        7: 'perfect 5th',
        8: 'minor 6th',
        9: 'major 6th',
        10: 'minor 7th',
        11: 'major 7th'
    },

    /**
     * Get the interval between two notes (in semitones)
     */
    getInterval(note1, note2) {
        const val1 = this.noteValues[note1];
        const val2 = this.noteValues[note2];
        return (val2 - val1 + 12) % 12;
    },

    /**
     * Detect chord from an array of note letters
     * @param {string[]} notes - Array of note letters like ['C', 'E', 'G']
     * @returns {object} - { name: 'C', fullName: 'C major', type: 'major' }
     */
    detectChord(notes) {
        if (!notes || notes.length < 2) {
            return null;
        }

        // Remove duplicates and sort by pitch
        const uniqueNotes = [...new Set(notes)];

        if (uniqueNotes.length === 2) {
            return this.detectInterval(uniqueNotes);
        }

        if (uniqueNotes.length === 3) {
            return this.detectTriad(uniqueNotes);
        }

        if (uniqueNotes.length === 4) {
            return this.detectSeventhChord(uniqueNotes);
        }

        // More than 4 notes - just return as cluster
        return {
            name: uniqueNotes.join('-'),
            fullName: uniqueNotes.join('-') + ' cluster',
            type: 'cluster'
        };
    },

    /**
     * Detect interval for two notes
     */
    detectInterval(notes) {
        const interval = this.getInterval(notes[0], notes[1]);
        return {
            name: notes[0] + '+' + notes[1],
            fullName: this.intervals[interval],
            type: 'interval'
        };
    },

    /**
     * Detect triad chord type
     */
    detectTriad(notes) {
        // Try each note as potential root
        for (let i = 0; i < notes.length; i++) {
            const root = notes[i];
            const otherNotes = notes.filter((_, idx) => idx !== i);

            // Get intervals from this root
            const intervals = otherNotes.map(note => this.getInterval(root, note)).sort((a, b) => a - b);

            // Check for known triad patterns
            const pattern = intervals.join(',');

            const triadPatterns = {
                '3,7': { type: 'minor', suffix: 'm' },      // minor 3rd + perfect 5th
                '4,7': { type: 'major', suffix: '' },       // major 3rd + perfect 5th
                '3,6': { type: 'diminished', suffix: 'dim' }, // minor 3rd + diminished 5th
                '4,8': { type: 'augmented', suffix: 'aug' },  // major 3rd + augmented 5th
                '2,7': { type: 'sus2', suffix: 'sus2' },    // major 2nd + perfect 5th
                '5,7': { type: 'sus4', suffix: 'sus4' },    // perfect 4th + perfect 5th
            };

            if (triadPatterns[pattern]) {
                const chordType = triadPatterns[pattern];
                return {
                    name: root + chordType.suffix,
                    fullName: root + ' ' + chordType.type,
                    type: chordType.type,
                    root: root
                };
            }
        }

        // No standard triad found - return as cluster
        const sortedNotes = this.sortNotesByPitch(notes);
        return {
            name: sortedNotes.join('-'),
            fullName: sortedNotes.join('-') + ' cluster',
            type: 'cluster'
        };
    },

    /**
     * Detect seventh chord type
     */
    detectSeventhChord(notes) {
        // Try each note as potential root
        for (let i = 0; i < notes.length; i++) {
            const root = notes[i];
            const otherNotes = notes.filter((_, idx) => idx !== i);

            // Get intervals from this root
            const intervals = otherNotes.map(note => this.getInterval(root, note)).sort((a, b) => a - b);

            // Check for known seventh chord patterns
            const pattern = intervals.join(',');

            const seventhPatterns = {
                '4,7,11': { type: 'major 7th', suffix: 'maj7' },     // maj3 + p5 + maj7
                '4,7,10': { type: 'dominant 7th', suffix: '7' },      // maj3 + p5 + min7
                '3,7,10': { type: 'minor 7th', suffix: 'm7' },        // min3 + p5 + min7
                '3,7,11': { type: 'minor major 7th', suffix: 'mMaj7' }, // min3 + p5 + maj7
                '3,6,10': { type: 'half-diminished', suffix: 'm7b5' }, // min3 + dim5 + min7
                '3,6,9': { type: 'diminished 7th', suffix: 'dim7' },  // min3 + dim5 + dim7
                '4,8,10': { type: 'augmented 7th', suffix: 'aug7' },  // maj3 + aug5 + min7
                '4,7,9': { type: '6th', suffix: '6' },                // maj3 + p5 + maj6
                '3,7,9': { type: 'minor 6th', suffix: 'm6' },         // min3 + p5 + maj6
                '2,7,10': { type: '7sus2', suffix: '7sus2' },         // maj2 + p5 + min7
                '5,7,10': { type: '7sus4', suffix: '7sus4' },         // p4 + p5 + min7
                '4,7,14': { type: 'add9', suffix: 'add9' },           // maj3 + p5 + maj9 (2 octaves up)
            };

            if (seventhPatterns[pattern]) {
                const chordType = seventhPatterns[pattern];
                return {
                    name: root + chordType.suffix,
                    fullName: root + ' ' + chordType.type,
                    type: chordType.type,
                    root: root
                };
            }
        }

        // Check if it's a triad with an added note
        const triadResult = this.findTriadInFourNotes(notes);
        if (triadResult) {
            return triadResult;
        }

        // No standard chord found - return as cluster
        const sortedNotes = this.sortNotesByPitch(notes);
        return {
            name: sortedNotes.join('-'),
            fullName: sortedNotes.join('-') + ' cluster',
            type: 'cluster'
        };
    },

    /**
     * Try to find a triad within four notes
     */
    findTriadInFourNotes(notes) {
        // Try removing each note and see if remaining form a triad
        for (let i = 0; i < notes.length; i++) {
            const threeNotes = notes.filter((_, idx) => idx !== i);
            const triadResult = this.detectTriad(threeNotes);

            if (triadResult && triadResult.type !== 'cluster') {
                const addedNote = notes[i];
                const interval = this.getInterval(triadResult.root, addedNote);

                // Name the added note
                let addSuffix = '';
                if (interval === 2) addSuffix = ' add9';
                else if (interval === 5) addSuffix = ' add11';
                else if (interval === 9) addSuffix = ' add6';

                return {
                    name: triadResult.name + addSuffix,
                    fullName: triadResult.fullName + addSuffix,
                    type: triadResult.type + ' extended',
                    root: triadResult.root
                };
            }
        }
        return null;
    },

    /**
     * Sort notes by their pitch value
     */
    sortNotesByPitch(notes) {
        return [...notes].sort((a, b) => this.noteValues[a] - this.noteValues[b]);
    },

    /**
     * Get a formatted chord display string
     * @param {string[]} notes - Array of note letters
     * @returns {object} - { notes: 'C + E + G', chordName: 'C', fullChordName: 'C major' }
     */
    getChordDisplay(notes) {
        const chord = this.detectChord(notes);

        return {
            notes: notes.join(' + '),
            chordName: chord ? chord.name : notes.join('-'),
            fullChordName: chord ? chord.fullName : 'Unknown',
            chordType: chord ? chord.type : 'unknown'
        };
    }
};
