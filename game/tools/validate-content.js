#!/usr/bin/env node
/**
 * CONTENT VALIDATOR — The Mellotron of Lost Voices
 *
 * Dev-only tool (never loaded by the game). Validates the hand-authored
 * content corpus in game/js/syntheses.js against game/js/data.js:
 *
 *   1. Key coverage: every combination of the 7 note letters exists exactly
 *      once — 21 duos, 35 trios, 35 quartets — with letters sorted ascending.
 *   2. Philosopher consistency: each entry's `philosophers` matches the
 *      note letters in its key via GameData.notePhilosophers.
 *   3. Arendt consistency: `arendtAppears` flags agree with
 *      GameData.arendtTriggers, and every flagged entry has an arendtEntry.
 *   4. Single notes: 7 philosophers x {low, mid, high}, non-empty text.
 *   5. Schema v2 conformance (exchanges/resolution shape) — enforced once
 *      the corpus is migrated; see SCHEMA_V2 flag below.
 *
 * Usage:
 *   node game/tools/validate-content.js           # validate, exit 1 on failure
 *   node game/tools/validate-content.js --chords  # also print the chord-quality
 *                                                 # table for all 91 combos
 */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

// Flip to true once syntheses.js is migrated to schema v2
// (duo/trio/quartet all expose `exchanges`/`movements` + `resolution`).
const SCHEMA_V2 = false;

const GAME_JS = path.join(__dirname, '..', 'js');

function loadGameModules() {
    const files = ['data.js', 'chordDetection.js', 'syntheses.js'];
    const source = files
        .map(f => fs.readFileSync(path.join(GAME_JS, f), 'utf8'))
        .join('\n;\n');
    const sandbox = { console };
    return vm.runInNewContext(
        source + '\n;({ GameData, ChordDetection, Syntheses })',
        sandbox,
        { filename: 'game-modules.js' }
    );
}

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

function combinations(arr, k) {
    if (k === 0) return [[]];
    if (arr.length < k) return [];
    const [first, ...rest] = arr;
    return [
        ...combinations(rest, k - 1).map(c => [first, ...c]),
        ...combinations(rest, k),
    ];
}

const errors = [];
const warnings = [];
const fail = msg => errors.push(msg);
const warn = msg => warnings.push(msg);

function checkCoverage(actualKeys, size, prefix) {
    const expected = combinations(LETTERS, size).map(c => prefix + c.join('_'));
    const expectedSet = new Set(expected);
    const actualSet = new Set(actualKeys);

    for (const key of expected) {
        if (!actualSet.has(key)) fail(`missing ${key}`);
    }
    for (const key of actualKeys) {
        if (!expectedSet.has(key)) {
            const letters = key.slice(prefix.length).split('_');
            const sorted = prefix + [...letters].sort().join('_');
            if (expectedSet.has(sorted) && !actualSet.has(sorted)) {
                fail(`unsorted key ${key} — should be ${sorted}`);
            } else {
                fail(`unexpected key ${key}`);
            }
        }
    }
    return expected;
}

function checkPhilosophers(GameData, key, prefix, entry) {
    const letters = key.slice(prefix.length).split('_');
    const expectedPhils = new Set(letters.map(l => GameData.notePhilosophers[l]));
    const actualPhils = new Set(entry.philosophers || []);
    if (expectedPhils.size !== actualPhils.size ||
        [...expectedPhils].some(p => !actualPhils.has(p))) {
        fail(`${key}: philosophers [${[...actualPhils]}] don't match notes ` +
             `[${letters}] → [${[...expectedPhils]}]`);
    }
}

function checkArendt(GameData, key, prefix, entry, triggerList) {
    const letters = key.slice(prefix.length);
    const shouldAppear = triggerList.includes(letters);
    const flagged = entry.arendtAppears === true;
    if (shouldAppear !== flagged) {
        fail(`${key}: arendtAppears=${flagged} but arendtTriggers says ${shouldAppear}`);
    }
    const arendtEntry = SCHEMA_V2 ? entry.arendtEntry : entry.synthesis?.arendtEntry;
    if (shouldAppear && !arendtEntry) {
        fail(`${key}: Arendt should appear but has no arendtEntry`);
    }
    if (!shouldAppear && arendtEntry) {
        warn(`${key}: has arendtEntry but Arendt is not triggered — dead content`);
    }
}

function checkSpeakers(key, entry, exchanges, allowArendt) {
    const valid = new Set(entry.philosophers || []);
    if (allowArendt) valid.add('arendt');
    for (const ex of exchanges) {
        if (!ex || typeof ex.text !== 'string' || !ex.text.trim()) {
            fail(`${key}: exchange with empty/missing text`);
        }
        if (!valid.has(ex.speaker)) {
            fail(`${key}: speaker '${ex.speaker}' not among ${[...valid].join(', ')}`);
        }
    }
}

function collectExchangesV1(tier, entry) {
    const s = entry.synthesis || {};
    if (tier === 'duo') {
        return [s.opening, s.response].filter(Boolean);
    }
    if (tier === 'trio') {
        return s.exchanges || [];
    }
    // quartet
    let out = [];
    for (const mov of ['movement1', 'movement2', 'movement3']) {
        if (s[mov] && s[mov].exchanges) out = out.concat(s[mov].exchanges);
    }
    return out;
}

function collectExchangesV2(tier, entry) {
    if (tier === 'quartet') {
        return (entry.movements || []).flatMap(m => m.exchanges || []);
    }
    return entry.exchanges || [];
}

function checkResolutionV1(tier, key, entry) {
    const s = entry.synthesis || {};
    const resolution = tier === 'duo' ? s.resolution
        : tier === 'trio' ? s.synthesis
        : s.grandSynthesis;
    if (typeof resolution !== 'string' || !resolution.trim()) {
        fail(`${key}: missing ${tier} resolution text`);
    }
}

function checkSchemaV2(tier, key, entry) {
    if (typeof entry.title !== 'string' || !entry.title.trim()) {
        fail(`${key}: missing title`);
    }
    if (typeof entry.resolution !== 'string' || !entry.resolution.trim()) {
        fail(`${key}: missing resolution`);
    }
    if (tier === 'duo') {
        if (!Array.isArray(entry.exchanges) || entry.exchanges.length < 2) {
            fail(`${key}: duo needs >= 2 exchanges`);
        }
        if (typeof entry.tension !== 'string' || !entry.tension.trim()) {
            fail(`${key}: missing tension`);
        }
    }
    if (tier === 'trio') {
        if (!Array.isArray(entry.exchanges) || entry.exchanges.length < 3) {
            fail(`${key}: trio needs >= 3 exchanges`);
        }
        if (typeof entry.climax !== 'string' || !entry.climax.trim()) {
            fail(`${key}: missing climax`);
        }
        if (typeof entry.preamble !== 'string' || !entry.preamble.trim()) {
            fail(`${key}: missing preamble`);
        }
    }
    if (tier === 'quartet') {
        if (!Array.isArray(entry.movements) || entry.movements.length < 1) {
            fail(`${key}: quartet needs >= 1 movement`);
        }
        for (const mov of entry.movements || []) {
            if (!Array.isArray(mov.exchanges) || mov.exchanges.length < 1) {
                fail(`${key}: movement without exchanges`);
            }
        }
        if (typeof entry.finale !== 'string' || !entry.finale.trim()) {
            fail(`${key}: missing finale`);
        }
        if (typeof entry.preamble !== 'string' || !entry.preamble.trim()) {
            fail(`${key}: missing preamble`);
        }
    }
    if (entry.arendtAppears) {
        const ae = entry.arendtEntry;
        if (!ae || typeof ae.intro !== 'string' || typeof ae.line !== 'string') {
            fail(`${key}: arendtEntry must be { intro, line }`);
        }
    }
}

function checkSingleNotes(Syntheses, GameData) {
    const expectedPhils = Object.values(GameData.notePhilosophers);
    const octaves = ['low', 'mid', 'high'];
    for (const phil of expectedPhils) {
        const notes = Syntheses.singleNotes?.[phil];
        if (!notes) {
            fail(`singleNotes: missing philosopher ${phil}`);
            continue;
        }
        for (const oct of octaves) {
            if (!notes[oct] || typeof notes[oct].text !== 'string' || !notes[oct].text.trim()) {
                fail(`singleNotes.${phil}.${oct}: missing or empty text`);
            }
        }
    }
}

function printChordTable(ChordDetection) {
    console.log('\nCHORD QUALITY TABLE (authoring reference)');
    console.log('==========================================');
    for (const size of [2, 3, 4]) {
        const label = { 2: 'DUOS', 3: 'TRIOS', 4: 'QUARTETS' }[size];
        console.log(`\n--- ${label} ---`);
        for (const combo of combinations(LETTERS, size)) {
            const chord = ChordDetection.detectChord(combo);
            const desc = chord ? `${chord.fullName} (${chord.type})` : '—';
            console.log(`  ${combo.join('_').padEnd(9)} ${desc}`);
        }
    }
}

function main() {
    const { GameData, ChordDetection, Syntheses } = loadGameModules();

    // 1. Coverage
    checkCoverage(Object.keys(Syntheses.twoNote || {}), 2, 'duo_');
    checkCoverage(Object.keys(Syntheses.threeNote || {}), 3, 'trio_');
    checkCoverage(Object.keys(Syntheses.fourNote || {}), 4, 'quartet_');

    // 2-5. Per-entry checks
    const tiers = [
        ['duo', 'duo_', Syntheses.twoNote || {}, null],
        ['trio', 'trio_', Syntheses.threeNote || {}, GameData.arendtTriggers.threeNote],
        ['quartet', 'quartet_', Syntheses.fourNote || {}, GameData.arendtTriggers.fourNote],
    ];

    for (const [tier, prefix, entries, triggers] of tiers) {
        for (const [key, entry] of Object.entries(entries)) {
            checkPhilosophers(GameData, key, prefix, entry);
            if (triggers) checkArendt(GameData, key, prefix, entry, triggers);
            const exchanges = SCHEMA_V2
                ? collectExchangesV2(tier, entry)
                : collectExchangesV1(tier, entry);
            if (exchanges.length === 0) {
                fail(`${key}: no exchanges found`);
            }
            checkSpeakers(key, entry, exchanges, entry.arendtAppears === true);
            if (SCHEMA_V2) {
                checkSchemaV2(tier, key, entry);
            } else {
                checkResolutionV1(tier, key, entry);
            }
        }
    }

    // Every Arendt trigger must correspond to an existing entry
    for (const letters of GameData.arendtTriggers.threeNote) {
        if (!(Syntheses.threeNote || {})['trio_' + letters]) {
            fail(`arendtTriggers.threeNote '${letters}' has no trio entry`);
        }
    }
    for (const letters of GameData.arendtTriggers.fourNote) {
        if (!(Syntheses.fourNote || {})['quartet_' + letters]) {
            fail(`arendtTriggers.fourNote '${letters}' has no quartet entry`);
        }
    }

    checkSingleNotes(Syntheses, GameData);

    // Report
    const duos = Object.keys(Syntheses.twoNote || {}).length;
    const trios = Object.keys(Syntheses.threeNote || {}).length;
    const quartets = Object.keys(Syntheses.fourNote || {}).length;
    console.log(`Corpus: ${duos} duos, ${trios} trios, ${quartets} quartets, ` +
                `${Object.keys(Syntheses.singleNotes || {}).length} philosophers of singles ` +
                `(schema ${SCHEMA_V2 ? 'v2' : 'v1'})`);

    for (const w of warnings) console.log(`  warn: ${w}`);

    if (errors.length > 0) {
        console.error(`\n${errors.length} error(s):`);
        for (const e of errors) console.error(`  FAIL: ${e}`);
        process.exit(1);
    }

    console.log('All content checks passed.');

    if (process.argv.includes('--chords')) {
        printChordTable(ChordDetection);
    }
}

main();
