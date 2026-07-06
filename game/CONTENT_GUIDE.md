# Content Guide — The Mellotron of Lost Voices

Authoring reference for `game/js/syntheses.js` (schema v2). Validate every
change with `node game/tools/validate-content.js`.

## The conceit

Seven philosophers are trapped on the tapes of a Mellotron; a note summons a
voice, a chord summons a debate. Every debate must arrive at a **concordant
resolution** — the `resolution` field — where the argument lands somewhere
honest. Concord is not agreement: it's the moment the dissonance resolves into
something both voices can let ring. Hannah Arendt is the hidden eighth voice
who materializes only on certain dark combinations.

## Schema v2

```js
// duo_X_Y (letters sorted)
{ philosophers, title, exchanges: [{speaker, text} x2-4], tension, resolution }

// trio_X_Y_Z
{ philosophers, title, arendtAppears, preamble, exchanges: [{speaker, text} x3+],
  arendtEntry?: { intro, line },   // required iff arendtAppears
  climax, resolution }

// quartet_W_X_Y_Z
{ philosophers, title, arendtAppears, preamble,
  movements: [{ theme, exchanges: [{speaker, text}...] }],
  arendtEntry?: { intro, line }, finale, resolution }
```

Beat rendering order: title(+preamble) → exchanges → Arendt (intro as stage
direction, line as her speech) → tension/climax/finale (stage direction) →
**resolution** (the concord moment, staged with light and retuning audio).

Field registers:
- `preamble` — the poster for the debate. One evocative line.
- `exchanges` — the philosophers themselves. Voice is everything (see cards).
- `tension` / `climax` / `finale` — a stage direction, third person, italic in
  game. Name what's actually at stake, sharpened to one line.
- `resolution` — the payoff. Aphoristic, earned, no speaker. It should feel
  like a chord resolving — and when possible, echo the *actual harmony* of the
  combination (table below).

## Voice cards

**Hobbes (C, brass, ghost blue)** — Clipped, actuarial, certain. Counts costs.
Dry contempt for optimism; the Civil War is always just offstage. Comedy:
morbid bluntness. *In concord he concedes:* peace, not obedience, was always
the point.

**Locke (D, strings, ghost gold)** — Reasonable to a fault, the patient
explainer; the committee chair of natural rights. Comedy: unflappable
politeness under fire. *Concedes:* rights need institutions, and institutions
need watching.

**Rousseau (E, choir, ghost green)** — Wounded, lyrical, accusatory; nostalgia
as a weapon. Feels everything personally. Comedy: storms out, comes back.
*Concedes:* there is no road back to Eden — only better company in exile.

**Voltaire (F, flute, ghost yellow)** — Fastest wit in the room; fights with a
smile, aphorism as rapier. Comedy: deflates everyone, including himself.
*Concedes rarely, and when he does it's devastating because it's sincere.*

**Mill (G, strings, ghost orange)** — Earnest, scrupulous, the born mediator
who steelmans everyone. Comedy: apologizes before disagreeing. *Concedes:*
liberty alone doesn't teach anyone what's worth wanting.

**Marx (A, brass, ghost red)** — Thunderous, materialist, historical; addresses
the centuries, not the room. Comedy: turns every topic into political economy.
*Concedes:* individuals exist — history is made by people, even if not in
conditions of their choosing.

**Nietzsche (B, organ, ghost purple)** — Aphoristic, ecstatic, half-laughing;
philosophizes with a hammer and dances away. Comedy: grandiosity punctured by
self-awareness. *Concedes:* even the free spirit needs interlocutors — enemies
worth having.

**Arendt (hidden 8th, choir, ghost white)** — Never "wins" a debate; she
reframes it. Speaks from witnessed catastrophe, without bitterness. She names
what the others, from their centuries, cannot see: totalitarianism, the
banality of evil, natality, plurality. Her `intro` is a stage direction (the
room changes); her `line` is measured and unanswerable.

## Landing the pun: chord quality → concord flavor

The engine detects the real harmony of each combination. Match the
resolution's *emotional* key to the chord's *musical* quality:

- **major** — genuine accord; the surprise of real agreement.
- **minor** — wistful accord; agreement tinged with loss.
- **7th / extended** — agreement with a question left ringing.
- **sus2 / sus4** — suspended: resolution deferred, and that's the insight.
- **diminished / half-diminished** — uneasy truce; the ground itself unstable.
- **cluster** — no triad exists: they agree only to keep arguing in tune.
  (Note: most Arendt triggers are clusters — she appears where harmony fails.)

### Duos (intervals)
A_B maj2 · A_C min3 · A_D P4 · A_E P5 · A_F min6 · A_G min7 · B_C min2 ·
B_D min3 · B_E P4 · **B_F tritone** · B_G min6 · C_D maj2 · C_E maj3 ·
C_F P4 · C_G P5 · D_E maj2 · D_F min3 · D_G P4 · E_F min2 · E_G min3 ·
F_G maj2

(B_F — Nietzsche/Voltaire — is the tritone, the *diabolus in musica*. Use it.)

### Trios
Majors: A_C_F (F), B_D_G (G), C_E_G (C) · Minors: A_C_E (Am), A_D_F (Dm),
B_E_G (Em) · Diminished: B_D_F · sus2: A_B_E, C_D_G · sus4: A_D_E, A_D_G,
C_F_G · Clusters: everything else (incl. Arendt trios A_C_G, A_B_C, A_C_D,
D_F_G, E_F_G, B_C_F; A_C_E is the one minor-key Arendt trio)

### Quartets
Major-family: A_B_C_F (Fmaj), A_B_D_G (Gadd9), C_D_E_G (Cadd9), A_C_E_F
(Fmaj7), B_C_E_G (Cmaj7) · Minor-family: A_C_D_F (Dm7), A_C_E_G (Am7),
A_D_E_F (Dm add9), B_D_E_G (Em7), B_E_F_G (Em) · Dominant: B_D_F_G (G7) ·
Diminished: A_B_D_F (Bø), B_C_D_F (Bdim), B_D_E_F · Suspended: A_B_D_E,
A_C_D_E, A_C_D_G, A_D_E_G, A_D_F_G, B_C_D_G, B_C_F_G, C_D_F_G, C_E_F_G,
A_B_E_F, A_B_E_G, A_C_F_G · Clusters: A_B_C_D, A_B_C_G, A_B_F_G, A_E_F_G,
B_C_D_E, B_C_E_F, C_D_E_F, D_E_F_G

## Craft rules

1. **Voices must be distinguishable blind.** Cover the speaker names; a reader
   should still know who's talking.
2. **Argue positions, not summaries.** They interrupt, needle, quote each
   other's books against them. Address each other by name (Thomas,
   Jean-Jacques, "Herr Marx").
3. **Wit with a real edge.** The existing corpus's best moments are funny
   *because* the philosophy is accurate. Elevate toward that standard —
   preserve lines that already sing.
4. **The resolution is earned, not imposed.** It must grow out of the
   exchanges, not arrive as a moral. No "perhaps both sides have a point"
   unless the *specific* point is named.
5. **Stage directions in *asterisks* inside exchange text sparingly** (the
   corpus uses them well for Voltaire's wine, Rousseau's sighs).
6. **Length discipline:** exchange lines ≤ ~280 chars; resolutions ≤ ~200;
   preambles/tensions ≤ ~140. The typewriter reveal makes every character a
   cost.
7. **Arendt's register is different.** Cooler, factual, devastating. Her
   intros describe the room changing ("The twentieth century enters,
   uninvited.").
