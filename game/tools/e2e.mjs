/**
 * E2E DRIVER — The Mellotron of Lost Voices
 *
 * Dev-only. Drives the real game in Chromium and verifies the whole
 * experience: beat pipeline through to the concord payoff, the 91-combo
 * sweep, save/reset behavior, the modal on matt.html, touch input, and
 * a zero-console-error policy.
 *
 * Usage:
 *   python3 -m http.server 8931 &          # from the repo root
 *   node game/tools/e2e.mjs                # BASE=http://localhost:8931 by default
 *   SHOTS=/tmp/shots node game/tools/e2e.mjs   # also write screenshots
 *
 * Requires Playwright (`npm i playwright` or a global install) and a
 * Chromium binary (CHROMIUM env var, /opt/pw-browsers/chromium default).
 */

import { chromium } from 'playwright';

const BASE = process.env.BASE || 'http://localhost:8931';
const SHOTS = process.env.SHOTS || null;
const CHROMIUM = process.env.CHROMIUM || '/opt/pw-browsers/chromium';

// Ignored console errors: sandboxed environments block Google Fonts and
// favicons; those failures are not game defects.
const IGNORED_ERRORS = [/ERR_CONNECTION_RESET/, /ERR_NAME_NOT_RESOLVED/, /404/, /fonts\.g/];

let failures = 0;
const check = (ok, label) => {
    console.log(`${ok ? '  ok ' : 'FAIL '} ${label}`);
    if (!ok) failures += 1;
};
const shot = async (page, name) => {
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}.png` });
};

const browser = await chromium.launch({ executablePath: CHROMIUM });

// ---------------------------------------------------------------
// Part 1: the game, played end to end
// ---------------------------------------------------------------
{
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const errors = [];
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push(String(e)));

    await page.goto(`${BASE}/game/index.html`);
    await page.waitForTimeout(800);
    await shot(page, 'e2e-01-title');

    await page.click('#start-button');
    await page.waitForTimeout(600);
    check(await page.evaluate(() => AudioEngine.context?.state) === 'running',
        'AudioContext running after Start gesture');
    await shot(page, 'e2e-02-stage');

    // --- The Full Council resists before the eighth voice is found ---
    for (const k of ['z', 'x', 'c', 'v', 'b', 'n', 'm']) await page.keyboard.press(k);
    await page.waitForTimeout(700);
    check((await page.evaluate(() => { Game.completeTyping(); return document.getElementById('dialogue-text').textContent; }))
        .includes('eighth reel'), 'seven notes are refused until the witness is found');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);

    // --- single note (C / Hobbes) ---
    await page.keyboard.press('z');
    await page.waitForTimeout(800);
    check(await page.evaluate(() => Game.state.isDialogueActive), 'single-note dialogue opens');
    check((await page.evaluate(() => document.getElementById('speaker-name').textContent))
        .includes('Hobbes'), 'C summons Hobbes');
    check(await page.evaluate(() => !!AudioEngine.hissSource), 'tape room tone is running');
    await shot(page, 'e2e-03-single');
    await page.keyboard.press('z'); // lift
    await page.waitForTimeout(400);

    // Helper: play a set of computer keys, then advance to the concord
    async function playToConcord(keys, label) {
        await page.keyboard.press('Escape'); // lift everything
        await page.waitForTimeout(350);
        for (const k of keys) await page.keyboard.press(k);
        await page.waitForTimeout(700);

        for (let i = 0; i < 40; i++) {
            const concord = await page.evaluate(() =>
                document.getElementById('dialogue-box').classList.contains('concord'));
            if (concord) {
                await page.waitForTimeout(900); // let the lockout + typing start
                await page.evaluate(() => Game.completeTyping());
                return true;
            }
            await page.evaluate(() => Game.advanceDialogue());
            await page.waitForTimeout(120);
            await page.evaluate(() => { if (Game.state.typing) Game.completeTyping(); });
        }
        check(false, `${label}: never reached concord`);
        return false;
    }

    // --- duo A+C (Marx/Hobbes) — verify the concord text IS the resolution ---
    if (await playToConcord(['n', 'z'], 'duo A_C')) {
        const { shown, expected } = await page.evaluate(() => ({
            shown: document.getElementById('dialogue-text').textContent,
            expected: Syntheses.twoNote['duo_A_C'].resolution,
        }));
        check(shown === expected, 'duo A_C concord shows the authored resolution');
        await shot(page, 'e2e-04-duo-concord');
    }

    // --- Arendt trio A+C+G ---
    if (await playToConcord(['n', 'z', 'b'], 'trio A_C_G')) {
        const sawArendt = await page.evaluate(() =>
            Game.state.philosophersUnlocked.has('arendt'));
        check(sawArendt, 'Arendt appears on trio A_C_G');
        await shot(page, 'e2e-05-arendt-concord');
    }

    // --- regression quartet A+D+E+G (was unreachable pre-fix) ---
    if (await playToConcord(['n', 'x', 'c', 'b'], 'quartet A_D_E_G')) {
        const { shown, expected, title } = await page.evaluate(() => ({
            shown: document.getElementById('dialogue-text').textContent,
            expected: Syntheses.fourNote['quartet_A_D_E_G'].resolution,
            title: Syntheses.fourNote['quartet_A_D_E_G'].title,
        }));
        check(shown === expected, `quartet A_D_E_G ("${title}") reaches its authored resolution`);
        await shot(page, 'e2e-06-quartet-concord');
    }
    await page.keyboard.press('Escape');

    // --- The Eighth Key: Arendt's black key answers alone ---
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    await page.evaluate(() => {
        const key = Mellotron.keys.find(k => k.midiNote === 75);
        Mellotron.pressKey(key);
    });
    await page.waitForTimeout(700);
    // advance past the first-time stage beat to her line
    await page.evaluate(() => { Game.completeTyping(); Game.advanceDialogue(); });
    await page.waitForTimeout(300);
    check((await page.evaluate(() => document.getElementById('speaker-name').textContent))
        .includes('Arendt'), 'the Eighth Key speaks with Arendt\'s voice');
    await page.evaluate(() => Mellotron.releaseAll());
    await page.waitForTimeout(300);

    // --- The Full Council sits once all eight voices are found ---
    if (await playToConcord(['z', 'x', 'c', 'v', 'b', 'n', 'm'], 'full council')) {
        const { shown, expected } = await page.evaluate(() => ({
            shown: document.getElementById('dialogue-text').textContent,
            expected: Syntheses.council.resolution,
        }));
        check(shown === expected, 'the Full Council reaches its whole-octave concord');
        await shot(page, 'e2e-10-council');
    }
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);

    // --- The Tape Archive: reels render, replays grant nothing ---
    await page.click('#archive-button');
    await page.waitForTimeout(500);
    const archive = await page.evaluate(() => ({
        open: !document.getElementById('archive-modal').classList.contains('hidden'),
        discovered: document.querySelectorAll('.reel-card.discovered').length,
        blanks: document.querySelectorAll('.reel-card.blank').length,
        count: document.getElementById('archive-count').textContent,
    }));
    check(archive.open && archive.discovered >= 3 && archive.blanks > 80,
        `archive renders reels (${archive.count}; ${archive.discovered} discovered)`);
    await shot(page, 'e2e-11-archive');

    const resonanceBefore = await page.evaluate(() => ({ ...Game.state.resonance }));
    await page.evaluate(() => {
        document.querySelector('.reel-card.discovered').click();
    });
    await page.waitForTimeout(600);
    const replay = await page.evaluate(() => ({
        active: Game.state.isDialogueActive,
        resonance: { ...Game.state.resonance },
    }));
    check(replay.active &&
        JSON.stringify(replay.resonance) === JSON.stringify(resonanceBefore),
        'archive replay runs the debate without granting resonance');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);

    // --- Idle haunting (invoked directly; the real trigger is a 45s timer) ---
    const haunt = await page.evaluate(() => {
        Game.idleHaunt();
        return {
            whisper: document.getElementById('haunt-whisper').classList.contains('visible'),
            keys: Mellotron.hauntedKeys.size,
        };
    });
    check(haunt.whisper && haunt.keys >= 2,
        `machine haunts an undiscovered chord (${haunt.keys} keys shimmer)`);

    // --- 91-combo sweep: every combination must produce a concord beat ---
    const sweep = await page.evaluate(() => {
        const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
        const combos = (k, start = 0, cur = []) => {
            if (cur.length === k) return [cur];
            let out = [];
            for (let i = start; i < letters.length; i++) {
                out = out.concat(combos(k, i + 1, [...cur, letters[i]]));
            }
            return out;
        };
        const problems = [];
        const tiers = [
            [2, 'duo_', Syntheses.twoNote, 'duo'],
            [3, 'trio_', Syntheses.threeNote, 'trio'],
            [4, 'quartet_', Syntheses.fourNote, 'quartet'],
        ];
        let total = 0;
        for (const [k, prefix, table, tier] of tiers) {
            for (const combo of combos(k)) {
                total += 1;
                const entry = table[prefix + combo.join('_')];
                if (!entry) { problems.push(prefix + combo.join('_') + ': missing'); continue; }
                const beats = Game.buildBeats(tier, entry, combo);
                const last = beats[beats.length - 1];
                if (!last || last.kind !== 'concord' || !last.text) {
                    problems.push(prefix + combo.join('_') + ': no concord beat');
                }
                if (!beats.some(b => b.kind === 'line')) {
                    problems.push(prefix + combo.join('_') + ': no dialogue lines');
                }
            }
        }
        return { total, problems };
    });
    check(sweep.problems.length === 0,
        `91-combo sweep: all ${sweep.total} combinations end in a concord` +
        (sweep.problems.length ? ` (problems: ${sweep.problems.slice(0, 5).join('; ')})` : ''));

    // --- save / reload / reset ---
    const before = await page.evaluate(() => ({
        unlocked: Game.state.philosophersUnlocked.size,
        combos: Game.state.combinationsPlayed.size,
    }));
    await page.reload();
    await page.waitForTimeout(700);
    const after = await page.evaluate(() => ({
        unlocked: Game.state.philosophersUnlocked.size,
        combos: Game.state.combinationsPlayed.size,
    }));
    check(after.unlocked === before.unlocked && after.combos === before.combos,
        `save survives reload (${after.unlocked} voices, ${after.combos} combos)`);

    // Earned ending: force thresholds, expect the invitation (not a force-fire)
    await page.evaluate(() => {
        Game.state.resonance.hobbes = 40;
        Game.state.resonance.marx = 35;
        Game.state.resonance.mill = 31;
        for (let i = 0; i < 15; i++) Game.state.combinationsPlayed.add('synthetic_' + i);
        Game.checkGameEnd();
    });
    check(await page.evaluate(() =>
        !document.getElementById('final-chord').classList.contains('hidden')),
        'meeting thresholds reveals the Final Chord invitation');
    await page.evaluate(() => document.getElementById('final-chord').click());
    await page.waitForTimeout(700);
    check(await page.evaluate(() => Game.state.screen) === 'ending', 'Final Chord opens the ending');
    await shot(page, 'e2e-07-ending');

    // Reset must zero everything
    await page.evaluate(() => Game.resetGame());
    const reset = await page.evaluate(() => ({
        res: Object.values(Game.state.resonance).reduce((a, b) => a + b, 0),
        combos: Game.state.combinationsPlayed.size,
        unlocked: Game.state.philosophersUnlocked.size,
        save: localStorage.getItem('mellotronSave'),
        screen: Game.state.screen,
    }));
    check(reset.res === 0 && reset.combos === 0 && reset.unlocked === 0
        && reset.save === null && reset.screen === 'title',
        'Begin Anew fully resets resonance, combos, unlocks, and save');

    const realErrors = errors.filter(e => !IGNORED_ERRORS.some(rx => rx.test(e)));
    check(realErrors.length === 0,
        `zero console errors${realErrors.length ? ': ' + realErrors[0] : ''}`);
    await page.close();
}

// ---------------------------------------------------------------
// Part 2: the modal on matt.html
// ---------------------------------------------------------------
{
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(`${BASE}/matt.html`);
    await page.waitForTimeout(600);
    await page.click('#mellotron-card');
    await page.waitForTimeout(1200);
    check(await page.evaluate(() =>
        document.getElementById('mellotron-modal').classList.contains('active')),
        'gear card opens the game modal');
    check(await page.evaluate(() =>
        document.getElementById('mellotron-game-frame').src.includes('game/index.html')),
        'iframe lazy-loads the game');
    await shot(page, 'e2e-08-modal');

    // postMessage close path (in-game Escape with nothing open)
    await page.evaluate(() => window.postMessage('mellotron:close', '*'));
    await page.waitForTimeout(600);
    check(await page.evaluate(() =>
        !document.getElementById('mellotron-modal').classList.contains('active')),
        'mellotron:close message closes the modal');
    await page.close();
}

// ---------------------------------------------------------------
// Part 3: touch input (phone emulation)
// ---------------------------------------------------------------
{
    const ctx = await browser.newContext({
        viewport: { width: 390, height: 664 },
        hasTouch: true,
        isMobile: true,
    });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/game/index.html`);
    await page.waitForTimeout(800);
    await page.tap('#start-button');
    await page.waitForTimeout(600);

    // Tap the middle-C key: compute its on-screen rect from the key model
    const target = await page.evaluate(() => {
        const key = Mellotron.keys.find(k => k.noteLetter === 'C' && k.octaveLevel === 'mid');
        const rect = Mellotron.canvas.getBoundingClientRect();
        const sx = rect.width / Mellotron.config.width;
        const sy = rect.height / Mellotron.config.height;
        return {
            x: rect.left + (key.x + key.width / 2) * sx,
            y: rect.top + (key.y + key.height - 18) * sy,
        };
    });
    await page.touchscreen.tap(target.x, target.y);
    await page.waitForTimeout(800);
    check(await page.evaluate(() => Game.state.isDialogueActive), 'touch tap latches a key and opens dialogue');
    await shot(page, 'e2e-09-mobile');
    await ctx.close();
}

await browser.close();
console.log(failures === 0 ? '\nALL E2E CHECKS PASSED' : `\n${failures} E2E CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
