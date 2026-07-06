/**
 * GAME DATA
 * All philosophers, quotes, dialogues, puzzles, and story content
 */

const GameData = {
    // ========================================
    // PHILOSOPHERS
    // ========================================
    philosophers: {
        hobbes: {
            id: 'hobbes',
            name: 'Thomas Hobbes',
            era: '17th Century',
            years: '1588-1679',
            color: '#A8C5D9', // Ghost blue
            instrument: 'brass',
            unlocked: false,
            position: 'order', // Leans toward order/security
            themes: ['security', 'fear', 'state', 'power', 'force'],
            bio: 'English philosopher who believed humans need a strong sovereign to prevent the "war of all against all." Author of Leviathan.',
        },
        locke: {
            id: 'locke',
            name: 'John Locke',
            era: '17th Century',
            years: '1632-1704',
            color: '#D4A574', // Ghost gold
            instrument: 'strings',
            unlocked: false,
            position: 'freedom', // Leans toward liberty
            themes: ['liberty', 'property', 'consent', 'reason', 'individual'],
            bio: 'Father of liberalism who argued for natural rights to life, liberty, and property. Influenced the American Revolution.',
        },
        rousseau: {
            id: 'rousseau',
            name: 'Jean-Jacques Rousseau',
            era: '18th Century',
            years: '1712-1778',
            color: '#7BA387', // Ghost green
            instrument: 'choir',
            unlocked: false,
            position: 'freedom', // Complex - values both equality and general will
            themes: ['nature', 'equality', 'society', 'freedom', 'virtue'],
            bio: 'Genevan philosopher who believed civilization corrupts our natural goodness. Wrote The Social Contract.',
        },
        voltaire: {
            id: 'voltaire',
            name: 'Voltaire',
            era: '18th Century',
            years: '1694-1778',
            color: '#D4C574', // Ghost yellow
            instrument: 'flute',
            unlocked: false,
            position: 'freedom',
            themes: ['reason', 'expression', 'liberty', 'justice'],
            bio: 'French Enlightenment writer who championed freedom of speech and separation of church and state.',
        },
        mill: {
            id: 'mill',
            name: 'John Stuart Mill',
            era: '19th Century',
            years: '1806-1873',
            color: '#D49A74', // Ghost orange
            instrument: 'strings',
            unlocked: false,
            position: 'freedom',
            themes: ['liberty', 'individual', 'democracy', 'expression'],
            bio: 'British philosopher who developed utilitarianism and wrote On Liberty, defending individual freedom.',
        },
        marx: {
            id: 'marx',
            name: 'Karl Marx',
            era: '19th Century',
            years: '1818-1883',
            color: '#C47474', // Ghost red
            instrument: 'brass',
            unlocked: false,
            position: 'order', // Collective over individual
            themes: ['equality', 'property', 'power', 'society', 'force'],
            bio: 'German philosopher who analyzed capitalism and class struggle. Co-authored The Communist Manifesto.',
        },
        nietzsche: {
            id: 'nietzsche',
            name: 'Friedrich Nietzsche',
            era: '19th Century',
            years: '1844-1900',
            color: '#9A74B8', // Ghost purple
            instrument: 'organ',
            unlocked: false,
            position: 'freedom', // Individual will over collective
            themes: ['power', 'individual', 'virtue', 'freedom'],
            bio: 'German philosopher who proclaimed "God is dead" and explored the will to power and self-overcoming.',
        },
        arendt: {
            id: 'arendt',
            name: 'Hannah Arendt',
            era: '20th Century',
            years: '1906-1975',
            color: '#E8E8F0', // Ghost white
            instrument: 'choir',
            unlocked: false,
            position: 'freedom',
            themes: ['democracy', 'freedom', 'power', 'society', 'justice'],
            bio: 'German-American philosopher who analyzed totalitarianism and the nature of political action.',
        }
    },

    // ========================================
    // ENDINGS
    // ========================================
    endings: {
        order: {
            title: "The Leviathan's Dream",
            philosophy: "Order",
            text: `The final chord rings out, and the philosophers fall silent. In the stillness, you understand: they have found peace in unity.

Hobbes smiles as he fades. "You see now," he whispers. "Security IS freedom - the freedom to live without fear."

The Mellotron plays one last note, rich with brass, and the spirits disperse into the morning light.

Perhaps civilization requires more structure than we admit. Perhaps order is not the opposite of liberty, but its prerequisite.

The tapes spin down. For the first time in fifty years, the machine is quiet.`,
            philosophyQuote: '"The condition of man is a condition of war of everyone against everyone." - Thomas Hobbes'
        },
        freedom: {
            title: "The Rights of Man",
            philosophy: "Liberty",
            text: `The final chord rings out, and the philosophers fall silent. In the stillness, you understand: they have found peace in plurality.

Locke nods approvingly as he fades. "Natural rights," he murmurs. "They cannot be given, only recognized. You have recognized them."

The Mellotron plays one last note, warm strings echoing, and the spirits disperse into the morning light.

Perhaps liberty is not chaos, but the foundation upon which all else is built. Perhaps individuals can be trusted after all.

The reels come to rest. The machine remembers everything, and demands nothing.`,
            philosophyQuote: '"Where there is no law, there is no freedom." - John Locke'
        },
        balance: {
            title: "The General Will",
            philosophy: "Synthesis",
            text: `The final chord rings out, and the philosophers fall silent. In the stillness, you understand: they have found peace in dialogue.

Neither order nor freedom alone, but the continuous conversation between them. Rousseau and Arendt exchange a glance - rivals who finally understand each other.

"The answer was never in choosing sides," Arendt says softly. "It was in keeping the argument alive."

The Mellotron plays one last chord - all instruments in harmony - and the spirits disperse into the morning light together.

Perhaps the synthesis is not an answer, but a question that must be asked again and again.

The tapes spin down - but the argument, like any good song, keeps playing long after the record ends.`,
            philosophyQuote: '"The public thing is to be treated as a public thing, discussed and deliberated upon by all." - Hannah Arendt'
        },
        witness: {
            title: "The Witness",
            philosophy: "Understanding",
            text: `The final chord rings out, and something unexpected happens. The other philosophers fade, but Hannah Arendt remains, more vivid than before.

"You listened," she says, not as approval but as recognition. "Not to find answers, but to understand why the questions matter."

She looks at the Mellotron, at the space where the others stood. "I spent my life trying to understand how ordinary people do terrible things. How political spaces collapse. How thinking stops."

"The philosophers here - they disagreed about everything. But they all thought. They all argued. They kept the conversation alive."

Her eyes meet yours. "That is what totalitarianism destroys. Not just bodies, but the capacity to think together, to appear before each other as who we are."

The Mellotron plays a final, haunting note.

"Remember what you heard here. The argument itself is the answer."

She fades - but you sense she's not gone. Just waiting. Watching.

The reels rest. The witness remains.`,
            philosophyQuote: '"The sad truth is that most evil is done by people who never make up their minds to be good or evil." - Hannah Arendt'
        }
    },

    // ========================================
    // NOTE TO PHILOSOPHER MAPPING
    // Each natural note (C-B) maps to a philosopher
    // ========================================
    notePhilosophers: {
        'C': 'hobbes',     // Security, order, fear, Leviathan
        'D': 'locke',      // Liberty, property, consent, natural rights
        'E': 'rousseau',   // Nature, equality, social contract
        'F': 'voltaire',   // Reason, tolerance, expression, wit
        'G': 'mill',       // Utilitarianism, individual liberty
        'A': 'marx',       // Class struggle, collective, equality
        'B': 'nietzsche',  // Will to power, Overman, death of God
        // Arendt is SECRET - appears only in specific combos
    },

    // ========================================
    // ARENDT TRIGGER COMBINATIONS
    // Hannah Arendt appears when these note combos are played
    // ========================================
    arendtTriggers: {
        threeNote: [
            'A_C_G',   // Marx + Hobbes + Mill - Totalitarian Temptation
            'A_B_C',   // Marx + Nietzsche + Hobbes - Will to Total Power
            'A_C_E',   // Marx + Hobbes + Rousseau - Origins of Oppression
            'A_C_D',   // Marx + Hobbes + Locke - Leviathan, Trustee, Committee
            'D_F_G',   // Locke + Voltaire + Mill - The Public Sphere
            'E_F_G',   // Rousseau + Voltaire + Mill - Democratic Voice
            'B_C_F',   // Nietzsche + Hobbes + Voltaire - Reason and Its Enemies
        ],
        fourNote: [
            'A_B_C_D', // Marx + Nietzsche + Hobbes + Locke - Faces of Power
            'A_C_D_G', // Marx + Hobbes + Locke + Mill - The State Question
            'A_B_C_E', // Marx + Nietzsche + Hobbes + Rousseau - The Radical Quartet
            'A_C_D_E', // Marx + Hobbes + Locke + Rousseau - The Social Contract Wars
            'D_E_F_G', // Locke + Rousseau + Voltaire + Mill - Democratic Foundations
            'A_D_F_G', // Marx + Locke + Voltaire + Mill - Liberty vs. Equality
            'A_B_C_G', // Marx + Nietzsche + Hobbes + Mill - Power's Shadows
        ]
    },

    // ========================================
    // PHILOSOPHER CODEX - Dynamic encyclopedia entries
    // ========================================
    philosopherCodex: {
        hobbes: {
            basic: "Thomas Hobbes believed life without government would be 'solitary, poor, nasty, brutish, and short.' His Leviathan argues for absolute sovereign power as the only protection from chaos.",
            insight: "Hobbes wrote during the English Civil War. His fear of disorder was not abstract philosophy - he witnessed the collapse of order firsthand.",
            deep: "Beneath Hobbes's call for absolute power lies a radical equality: in the state of nature, even the weakest can kill the strongest. This fear-equality drives his social contract.",
            hint: "Combine Hobbes with Locke and Rousseau for the Social Contract Summit - three architects debating humanity's original agreement."
        },
        locke: {
            basic: "John Locke championed natural rights: life, liberty, and property. Government exists only to protect these rights, and citizens may resist tyranny.",
            insight: "Locke's philosophy justified the Glorious Revolution of 1688. His ideas became the intellectual foundation of liberal democracy.",
            deep: "Locke's theory of property - that we own what we 'mix our labor with' - became the basis for both capitalism and, ironically, its Marxist critique.",
            hint: "Pair Locke with Mill for The Liberty Lineage - two centuries of liberal thought in conversation."
        },
        rousseau: {
            basic: "Jean-Jacques Rousseau believed civilization corrupts our natural goodness. 'Man is born free, and everywhere he is in chains.'",
            insight: "Rousseau was a contradictory figure - a philosopher of nature who abandoned his own children, a critic of society who craved its approval.",
            deep: "His concept of the 'general will' - what is truly best for everyone, not just what they want - remains both inspiring and troubling.",
            hint: "Combine Rousseau with Voltaire for The Civilized Quarrel - two Enlightenment giants who famously despised each other."
        },
        voltaire: {
            basic: "Voltaire was the great satirist of the Enlightenment. He fought superstition with wit: 'Ecrasez l'infame!' - Crush the infamous thing!",
            insight: "Voltaire was imprisoned in the Bastille twice and exiled multiple times. His pen proved mightier than the censors.",
            deep: "Despite his attacks on religious authority, Voltaire was no atheist. He believed in a clockwork God who set the universe in motion.",
            hint: "Voltaire + Hobbes + Locke creates Power, Rights, and Ridicule - the absolutist, the liberal, and the satirist walk into a salon..."
        },
        mill: {
            basic: "John Stuart Mill refined utilitarianism: the greatest happiness for the greatest number. His 'harm principle' limits liberty only to prevent harm to others.",
            insight: "Mill was raised as an experiment in education by his philosopher father. He suffered a mental breakdown at 20, finding recovery through poetry.",
            deep: "Mill's feminism, expressed in 'The Subjection of Women,' was radical for his time. He credited his wife Harriet Taylor as his intellectual equal.",
            hint: "Mill + Locke + Voltaire creates The Public Sphere - three champions of free expression and public debate."
        },
        marx: {
            basic: "Karl Marx saw history as the history of class struggle. Under capitalism, workers are alienated from their labor, their products, and each other.",
            insight: "Marx spent decades in poverty in London, supported by Engels while writing Capital. He witnessed both the promise and horror of industrial capitalism.",
            deep: "Marx's prediction: capitalism would inevitably produce its own gravediggers as workers become conscious of their exploitation.",
            hint: "Marx + Hobbes + Locke creates Leviathan, Trustee, Committee - three verdicts on what the state is, and a witness on what it must never become."
        },
        nietzsche: {
            basic: "Friedrich Nietzsche declared 'God is dead' - not as celebration but diagnosis. Without divine authority, we must create our own values.",
            insight: "Nietzsche wrote while battling illness and isolation. His sister later distorted his work to support Nazi ideology - a terrible irony for a critic of nationalism.",
            deep: "The Overman is not a master race but an aspiration: the human who overcomes resentment and creates meaning through their own will.",
            hint: "Nietzsche + Hobbes + Voltaire creates Reason and Its Enemies - what remains when reason confronts its limits and its critics?"
        },
        arendt: {
            basic: "Hannah Arendt witnessed totalitarianism firsthand and spent her life understanding how such horror becomes possible.",
            insight: "Arendt's concept of 'the banality of evil' - that terrible acts are committed by ordinary people following orders - remains deeply unsettling.",
            deep: "For Arendt, politics is the space where we appear to each other as unique individuals. Totalitarianism destroys this space, making us superfluous.",
            hint: "Arendt appears when three or more philosophers converge on themes of power, totalitarianism, or the public sphere. Listen for her voice..."
        }
    }
};
