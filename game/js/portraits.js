/**
 * SPECTRAL CAMEOS
 * Inline SVG portraits — no image assets. Each philosopher appears as a
 * ghost-lit silhouette inside a tape-reel medallion, tinted through
 * currentColor (set by the .philosopher-portrait.<id> / codex CSS).
 *
 * Portraits.render(id) -> SVG markup string.
 */

const Portraits = {

    /**
     * Silhouette layers per philosopher. Each layer: { d, o (opacity) }.
     * Canvas is 200x200; the medallion clips to a circle r=84 at (100,100).
     * Layers are painted in order — hair/garment masses first, the lighter
     * face plane on top, feature accents (mustache, ruff, spectacles) last.
     */
    // Face planes, shared between the light face layer and the evenodd
    // cutouts that keep hair masses from stacking opacity over the face.
    faces: {
        hobbes: 'M79,88 C79,60 121,60 121,88 C121,110 112,124 100,124 C88,124 79,110 79,88 Z',
        locke: 'M81,92 C81,66 119,66 119,92 C119,112 111,126 100,126 C89,126 81,112 81,92 Z',
        rousseau: 'M75,98 C75,72 125,72 125,98 C125,118 113,132 100,132 C87,132 75,118 75,98 Z',
        mill: 'M79,86 C79,56 121,56 121,86 C121,114 111,130 100,130 C89,130 79,114 79,86 Z',
        marx: 'M78,88 C78,58 122,58 122,88 C122,106 114,118 100,118 C86,118 78,106 78,88 Z',
        marxHole: 'M84,88 C84,66 116,66 116,88 C116,102 110,110 100,110 C90,110 84,102 84,88 Z',
        nietzsche: 'M78,90 C78,64 122,64 122,90 C122,110 113,124 100,124 C87,124 78,110 78,90 Z',
        arendt: 'M79,92 C79,68 121,68 121,92 C121,112 112,126 100,126 C88,126 79,112 79,92 Z',
    },

    busts: {
        // Thomas Hobbes — long side-parted hair to the jaw, the wide ruff
        hobbes: [
            // hair: full curtain around the head (face cut out)
            { d: 'M64,92 C62,44 138,44 136,92 C136,116 132,130 124,138 L112,130 C118,118 122,104 121,92 L79,92 C78,104 82,118 88,130 L76,138 C68,130 64,116 64,92 Z',
              cut: 'hobbes', o: 0.78 },
            // face
            { d: 'FACE:hobbes', o: 0.34 },
            // the great ruff — a clean platter
            { d: 'M54,138 C62,127 84,122 100,122 C116,122 138,127 146,138 C138,148 116,152 100,152 C84,152 62,148 54,138 Z', o: 0.8 },
            // shoulders
            { d: 'M34,186 C44,160 68,150 100,150 C132,150 156,160 166,186 Z', o: 0.62 },
        ],

        // John Locke — long center-parted curtains to the shoulders
        locke: [
            // hair: parted at the crown, two long falls (face cut out)
            { d: 'M100,42 C64,42 58,74 60,112 C61,138 68,154 80,160 L88,150 C82,136 80,116 81,96 C83,76 90,62 100,62 C110,62 117,76 119,96 C120,116 118,136 112,150 L120,160 C132,154 139,138 140,112 C142,74 136,42 100,42 Z',
              cut: 'locke', o: 0.78 },
            // face
            { d: 'FACE:locke', o: 0.34 },
            // collar knot
            { d: 'M92,128 L100,142 L108,128 L104,150 L96,150 Z', o: 0.7 },
            // shoulders
            { d: 'M40,186 C50,158 72,146 100,146 C128,146 150,158 160,186 Z', o: 0.62 },
        ],

        // Jean-Jacques Rousseau — the round fur cap, the high coat collar
        rousseau: [
            // face first, cap overlaps the brow naturally
            { d: 'FACE:rousseau', o: 0.36 },
            // fur cap: wide soft dome pulled low, ragged fur lip
            { d: 'M58,66 C58,34 142,34 142,66 C142,76 139,82 134,86 C128,82 124,84 118,82 C110,86 106,82 100,84 C94,82 90,86 82,82 C76,84 72,82 66,86 C61,82 58,76 58,66 Z', o: 0.85 },
            // side hair escaping the cap
            { d: 'M66,86 C64,98 66,110 72,118 C70,106 71,94 74,86 Z', o: 0.6 },
            { d: 'M134,86 C136,98 134,110 128,118 C130,106 129,94 126,86 Z', o: 0.6 },
            // high coat collar rising toward the jaw
            { d: 'M56,186 C60,156 70,140 84,132 L92,142 L84,186 Z', o: 0.75 },
            { d: 'M144,186 C140,156 130,140 116,132 L108,142 L116,186 Z', o: 0.75 },
            { d: 'M80,186 C84,158 92,146 100,146 C108,146 116,158 120,186 Z', o: 0.55 },
        ],

        // Voltaire — profile facing right: rolled wig, sharp nose, wry mouth
        voltaire: [
            // wig: swept back with two side rolls
            { d: 'M120,42 C86,38 66,56 64,84 C63,100 66,112 72,120 C60,120 54,112 52,102 C48,116 56,130 70,132 C60,134 54,130 50,124 C50,140 62,148 76,146 L84,140 C76,124 76,102 82,86 C90,64 104,54 120,54 Z', o: 0.8 },
            // face in profile: brow, nose, lip, chin
            { d: 'M120,54 C132,58 138,68 137,78 C136,84 138,88 146,96 L148,100 L136,102 C138,106 140,108 138,111 L131,112 C133,116 132,120 128,122 C122,130 110,136 98,136 L84,140 C76,120 78,96 86,80 C94,62 106,52 120,54 Z', o: 0.4 },
            // the knowing mouth-corner shadow
            { d: 'M124,113 C128,112 132,112 134,113 C132,117 127,118 124,116 Z', o: 0.7 },
            // shoulders
            { d: 'M44,186 C54,158 76,146 104,146 C130,146 150,158 158,186 Z', o: 0.62 },
        ],

        // John Stuart Mill — high bald crown, sideburns, stiff wing collar
        mill: [
            // face and bare dome
            { d: 'FACE:mill', o: 0.4 },
            // side hair: low crescents hugging the temples down into sideburns
            { d: 'M74,96 C72,86 74,78 78,72 C77,84 78,96 80,106 C82,118 85,126 90,132 L84,136 C78,128 75,112 74,96 Z', o: 0.8 },
            { d: 'M126,96 C128,86 126,78 122,72 C123,84 122,96 120,106 C118,118 115,126 110,132 L116,136 C122,128 125,112 126,96 Z', o: 0.8 },
            // brow line hint
            { d: 'M86,88 C92,86 108,86 114,88 C108,90 92,90 86,88 Z', o: 0.3 },
            // wing collar points and cravat
            { d: 'M84,134 L96,148 L92,160 L80,144 Z', o: 0.75 },
            { d: 'M116,134 L104,148 L108,160 L120,144 Z', o: 0.75 },
            { d: 'M96,148 L104,148 L102,158 L98,158 Z', o: 0.6 },
            { d: 'M42,186 C52,158 74,148 100,148 C126,148 148,158 158,186 Z', o: 0.62 },
        ],

        // Karl Marx — the mane and the beard, a single leonine mass
        marx: [
            // face plane behind everything
            { d: 'FACE:marx', o: 0.38 },
            // mane: enormous, rough-edged, opening at the brow
            { d: 'M100,32 C62,32 48,60 52,90 C54,106 62,116 72,122 C68,110 66,98 68,86 C72,64 84,54 100,54 C116,54 128,64 132,86 C134,98 132,110 128,122 C138,116 146,106 148,90 C152,60 138,32 100,32 Z', o: 0.84 },
            // beard: begins at the cheekbones, swallows the jaw, falls broad
            { d: 'M68,96 C72,88 78,90 82,100 C88,110 94,114 100,114 C106,114 112,110 118,100 C122,90 128,88 132,96 C138,110 138,138 130,154 C122,168 112,172 100,172 C88,172 78,168 70,154 C62,138 62,110 68,96 Z', o: 0.86 },
            // mustache riding the beard's upper edge
            { d: 'M82,104 C88,98 112,98 118,104 C112,110 88,110 82,104 Z', o: 0.55 },
            { d: 'M36,186 C48,164 68,156 100,156 C132,156 152,164 164,186 Z', o: 0.62 },
        ],

        // Friedrich Nietzsche — swept-back hair, the monumental mustache
        nietzsche: [
            // face plane first
            { d: 'FACE:nietzsche', o: 0.38 },
            // hair: one thick swept-back mass, low over the temples
            { d: 'M100,36 C66,36 54,60 58,86 C60,100 68,110 78,116 C72,100 72,80 80,68 C86,58 92,54 100,54 C108,54 114,58 120,68 C128,80 128,100 122,116 C132,110 140,100 142,86 C146,60 134,36 100,36 Z', o: 0.82 },
            // the mustache: a broad awning drooping past the mouth
            { d: 'M74,108 C82,100 92,97 100,97 C108,97 118,100 126,108 C129,114 127,124 122,132 C118,126 116,118 112,114 C108,111 92,111 88,114 C84,118 82,126 78,132 C73,124 71,114 74,108 Z', o: 0.94 },
            { d: 'M42,186 C52,160 74,148 100,148 C126,148 148,160 158,186 Z', o: 0.62 },
        ],

        // Hannah Arendt — the short waved bob, direct gaze
        arendt: [
            // hair: waved bob, fuller at the sides (face cut out)
            { d: 'M100,42 C66,42 56,66 58,92 C59,108 65,120 75,128 C71,116 70,102 72,90 C75,70 85,60 100,60 C115,60 125,70 128,90 C130,102 129,116 125,128 C135,120 141,108 142,92 C144,66 134,42 100,42 Z',
              cut: 'arendt', o: 0.78 },
            // wave detail at the temples
            { d: 'M64,100 C62,110 64,120 71,128 C67,118 67,108 69,100 Z', o: 0.55 },
            { d: 'M136,100 C138,110 136,120 129,128 C133,118 133,108 131,100 Z', o: 0.55 },
            // face
            { d: 'FACE:arendt', o: 0.36 },
            // simple blouse with a soft collar
            { d: 'M90,132 C94,140 106,140 110,132 L112,148 L88,148 Z', o: 0.7 },
            { d: 'M44,186 C54,158 76,146 100,146 C124,146 146,158 156,186 Z', o: 0.62 },
        ],
    },

    /**
     * Render a philosopher's cameo as an SVG string
     */
    render(id) {
        const layers = this.busts[id];
        const initial = (typeof GameData !== 'undefined' && GameData.philosophers[id])
            ? GameData.philosophers[id].name.charAt(0)
            : '?';

        // Guaranteed floor: the monogram medallion
        if (!layers) {
            return this.medallion(id, `
                <text x="100" y="122" text-anchor="middle"
                      font-family="'Playfair Display', Georgia, serif"
                      font-size="64" fill="currentColor" fill-opacity="0.8">${initial}</text>
            `);
        }

        const paths = layers
            .map(l => {
                let d = l.d;
                // Face-plane shorthand
                if (d.startsWith('FACE:')) {
                    d = this.faces[d.slice(5)];
                }
                // Hair masses carry a face cutout so opacities don't stack
                if (l.cut) {
                    return `<path d="${d} ${this.faces[l.cut]}" fill-rule="evenodd" ` +
                           `fill="currentColor" fill-opacity="${l.o}"/>`;
                }
                return `<path d="${d}" fill="currentColor" fill-opacity="${l.o}"/>`;
            })
            .join('');

        return this.medallion(id, `
            <g filter="url(#pt-ghost-${id})" mask="url(#pt-fade-${id})">${paths}</g>
        `);
    },

    /**
     * The shared medallion: tinted glow, tape-reel ring, clipped content
     */
    medallion(id, content) {
        return `
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
        <radialGradient id="pt-glow-${id}" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stop-color="currentColor" stop-opacity="0.30"/>
            <stop offset="55%" stop-color="currentColor" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
        </radialGradient>
        <filter id="pt-ghost-${id}" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="2" seed="11" result="n"/>
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5"/>
        </filter>
        <mask id="pt-fade-${id}">
            <linearGradient id="pt-fadegrad-${id}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fff"/>
                <stop offset="78%" stop-color="#fff"/>
                <stop offset="100%" stop-color="#666"/>
            </linearGradient>
            <rect x="0" y="0" width="200" height="200" fill="url(#pt-fadegrad-${id})"/>
        </mask>
        <clipPath id="pt-clip-${id}">
            <circle cx="100" cy="100" r="84"/>
        </clipPath>
    </defs>

    <circle cx="100" cy="100" r="98" fill="url(#pt-glow-${id})"/>

    <g clip-path="url(#pt-clip-${id})">${content}</g>

    <!-- tape-reel ring -->
    <circle cx="100" cy="100" r="84" fill="none"
            stroke="currentColor" stroke-opacity="0.4" stroke-width="1.5"/>
    <circle cx="100" cy="100" r="90" fill="none"
            stroke="currentColor" stroke-opacity="0.16" stroke-width="1"/>
    <g stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5">
        ${[0, 60, 120, 180, 240, 300].map(a => {
            const r1 = 84, r2 = 90;
            const rad = (a - 90) * Math.PI / 180;
            const x1 = 100 + r1 * Math.cos(rad), y1 = 100 + r1 * Math.sin(rad);
            const x2 = 100 + r2 * Math.cos(rad), y2 = 100 + r2 * Math.sin(rad);
            return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
        }).join('')}
    </g>
</svg>`;
    }
};
