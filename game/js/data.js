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
            portrait: 'assets/images/philosophers/hobbes.png',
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
            portrait: 'assets/images/philosophers/locke.png',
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
            portrait: 'assets/images/philosophers/rousseau.png',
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
            portrait: 'assets/images/philosophers/voltaire.png',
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
            portrait: 'assets/images/philosophers/mill.png',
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
            portrait: 'assets/images/philosophers/marx.png',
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
            portrait: 'assets/images/philosophers/nietzsche.png',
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
            portrait: 'assets/images/philosophers/arendt.png',
            bio: 'German-American philosopher who analyzed totalitarianism and the nature of political action.',
        }
    },

    // ========================================
    // SINGLE KEY QUOTES
    // Each philosopher responds to concepts related to their themes
    // ========================================
    quotes: {
        hobbes: {
            default: "Ah, you summon me from these wretched tapes. Very well. What wisdom do you seek from one who has seen humanity's true nature?",
            security: "Yes, SECURITY! Without it, life is solitary, poor, nasty, brutish, and short. I know these words echo endlessly in these magnetic ribbons...",
            fear: "Fear of death is the beginning of wisdom. It is what drives men to form commonwealths, to surrender their natural liberty for protection.",
            state: "The Leviathan! The mortal god to whom we owe our peace and defence. Without the sovereign, chaos reigns eternal.",
            power: "Power is the present means to obtain some future apparent good. And the greatest power is that which compels all others.",
            force: "Covenants without the sword are but words, and of no strength to secure a man at all.",
            nature: "*scoffs* The state of nature is war! Not peace, not harmony - but the constant fear of violent death.",
            freedom: "True freedom is found only within the commonwealth, under the protection of sovereign power. Outside it? Only terror.",
            liberty: "Liberty and necessity are consistent. Men act freely when they act according to their will - but their will is caused.",
        },
        locke: {
            default: "Good day, friend. I find myself trapped in these curious tapes, yet my ideas, I hope, remain clear and free.",
            liberty: "The end of law is not to abolish or restrain, but to preserve and enlarge freedom. All mankind being equal and independent...",
            property: "Every man has a property in his own person. The labor of his body and the work of his hands are properly his.",
            consent: "Men being by nature all free, equal, and independent, no one can be subjected to political power without his own consent.",
            reason: "The candle that is set up in us shines bright enough for all our purposes. Reason must be our last judge and guide in everything.",
            individual: "No man in civil society can be exempted from the laws of it. Each of us is born free, with natural rights no government may rightfully take.",
            nature: "In the state of nature, we are free and equal - not at war, as poor Thomas believes. Reason governs us toward peace.",
            security: "Security of property is the great end for which men enter into society. But security must never eclipse the rights it protects.",
            freedom: "Freedom of men under government is to have a standing rule to live by, common to every one of that society.",
        },
        rousseau: {
            default: "*sighs deeply* Another soul seeks wisdom from these tangled tapes. Tell me, do you also feel the chains of civilization?",
            nature: "Man is born free, and everywhere he is in chains! In the state of nature, we were good, innocent, uncorrupted by society's poison.",
            equality: "The first man who enclosed a piece of land and said 'This is mine,' and found people simple enough to believe him, was the founder of civil society and all its inequalities.",
            society: "Society corrupts! It teaches us vanity, comparison, jealousy. The noble savage knew peace; we know only competition.",
            freedom: "To renounce freedom is to renounce being a man. It is incompatible with man's nature, to remove all freedom from his will.",
            virtue: "Virtue is the strength and activity of the soul. In civilized society, we trade genuine virtue for mere appearance.",
            democracy: "The general will! Not the will of all, but what is truly best for the whole. When we vote, we ask not what we want, but what is right.",
            individual: "Man is born good but society corrupts him. Individual authenticity is lost in the masks we wear for others.",
            constraint: "We must force men to be free! The general will, properly understood, liberates us from our petty, selfish desires.",
        },
        voltaire: {
            default: "Ha! Even in death, I find myself performing. Very well, what burning question requires my wit?",
            reason: "If God did not exist, it would be necessary to invent him. But reason - reason is our divine gift, and we must use it!",
            expression: "I disapprove of what you say, but I will defend to the death your right to say it. Though in my current state, death holds little threat.",
            liberty: "Liberty of thought is the life of the soul. Without it, we are merely automatons, dancing to the strings of tyrants.",
            justice: "It is better to risk saving a guilty person than to condemn an innocent one. Justice must be blind, yet never stupid.",
            tyranny: "Every man is guilty of all the good he did not do. And tyrants? They are guilty of manufacturing the conditions for evil.",
            democracy: "Democracy is merely the bludgeoning of the people, by the people, for the people. Yet I admit no better alternative exists.",
            state: "The institution of government is meant to make men as happy as nature permits. Too often, it achieves the opposite.",
            religion: "Superstition sets the whole world in flames; philosophy quenches them. Question everything, especially that which claims divine authority!",
        },
        mill: {
            default: "Greetings. Though these tapes confine my voice, they cannot constrain my dedication to human flourishing.",
            liberty: "The only freedom which deserves the name is that of pursuing our own good in our own way, so long as we do not harm others.",
            individual: "The worth of a state is the worth of the individuals composing it. Protect individuality, and you protect civilization.",
            expression: "If all mankind minus one were of one opinion, they would have no right to silence that one person. Truth emerges through debate.",
            democracy: "The best government is that which teaches us to govern ourselves. Representative democracy, properly constructed, achieves this.",
            happiness: "Actions are right in proportion as they tend to promote happiness, wrong as they produce the reverse. The greatest good for the greatest number.",
            society: "Society has no right to coerce an individual for his own good. Only harm to others justifies interference with liberty.",
            tyranny: "The tyranny of the majority is among the evils against which society requires to be on guard. Numbers alone do not make right.",
            equality: "All persons have an equal claim to all advantages, both natural and social. Equal opportunity is the foundation of justice.",
        },
        marx: {
            default: "So, the specter still haunts these tapes! What do you want to know about the liberation of the working class?",
            equality: "From each according to his ability, to each according to his needs! True equality requires the abolition of class distinction.",
            property: "Property is theft! The bourgeoisie accumulates capital through the exploitation of labor. This cannot stand.",
            power: "The history of all hitherto existing society is the history of class struggles. Power is always about who controls the means of production.",
            society: "Religion is the opium of the people. But so too are the comfortable illusions of bourgeois society. Wake up!",
            force: "The ruling ideas of each age have ever been the ideas of its ruling class. Sometimes revolution is the only answer.",
            freedom: "Freedom in capitalist society always remains about the same as it was in ancient Greek republics: freedom for slave-owners.",
            state: "The executive of the modern state is nothing but a committee for managing the common affairs of the whole bourgeoisie.",
            labor: "Workers of the world, unite! You have nothing to lose but your chains!",
        },
        nietzsche: {
            default: "*laughs* You dare to summon the philosopher with the hammer? Very well, let us philosophize!",
            power: "The will to power! Not power over others, but the drive to overcome oneself, to become who you truly are!",
            virtue: "There are no moral facts, only moral interpretations. What we call virtue is often weakness wearing a mask.",
            individual: "Become who you are! The individual must create their own values, not inherit them from the herd.",
            freedom: "Freedom means that the manly instincts dominate over other instincts. What is freedom? Having the will to be responsible.",
            morality: "Morality is the herd-instinct in the individual. The overman creates values; the herd merely follows.",
            society: "The mob has no right to impose its values on the exceptional individual. Society fears greatness.",
            truth: "There are no facts, only interpretations. And even this is an interpretation!",
            god: "God is dead! And we have killed him. Now we must become gods ourselves to seem worthy of the deed.",
        },
        arendt: {
            default: "In this strange imprisonment between tapes, I continue to think. What shall we think about together?",
            democracy: "The political realm rises directly out of acting together. Democracy is not about voting; it is about speaking and acting in public.",
            freedom: "Men are free as long as they act, neither before nor after; for to be free and to act are the same.",
            power: "Power corresponds to the human ability to act in concert. It is never the property of an individual; it belongs to a group.",
            society: "The sad truth is that most evil is done by people who never make up their minds to be good or evil. Thoughtlessness breeds tyranny.",
            justice: "No punishment has ever possessed enough power of deterrence to prevent crimes from being committed. Justice must be active, not reactive.",
            totalitarianism: "The essence of totalitarian government is terror. And terror requires isolation - the destruction of the public realm.",
            action: "Action is the only activity that goes on directly between men. Through action, we disclose who we are.",
            plurality: "Plurality is the condition of human action. We are all the same - that is, human - in such a way that nobody is ever the same as anyone else.",
        }
    },

    // ========================================
    // TWO-KEY DIALOGUES
    // When player presses two keys, two philosophers debate
    // ========================================
    dialogues: {
        // Hobbes vs Locke - Classic debate on human nature
        'hobbes-locke': {
            philosophers: ['hobbes', 'locke'],
            trigger: ['security', 'liberty'],
            exchanges: [
                {
                    speaker: 'hobbes',
                    text: "You would let men run free? Without a sovereign to keep them in awe, they would tear each other apart!"
                },
                {
                    speaker: 'locke',
                    text: "Thomas, your view of humanity is too dark. In the state of nature, reason guides us toward peace, not war."
                },
                {
                    speaker: 'hobbes',
                    text: "Reason? Ha! When scarcity threatens, reason abandons men faster than courage. Only fear maintains order."
                },
                {
                    speaker: 'locke',
                    text: "Fear may compel obedience, but it cannot inspire genuine virtue. Consent, not terror, is the true foundation of legitimate authority."
                }
            ]
        },

        // Rousseau vs Hobbes - State of nature
        'rousseau-hobbes': {
            philosophers: ['rousseau', 'hobbes'],
            trigger: ['nature', 'society'],
            exchanges: [
                {
                    speaker: 'rousseau',
                    text: "Thomas, you paint natural man as a brute! But it was civilization that taught us cruelty, not nature."
                },
                {
                    speaker: 'hobbes',
                    text: "Romantic nonsense! Your 'noble savage' is a fantasy. Competition for resources made war inevitable."
                },
                {
                    speaker: 'rousseau',
                    text: "Competition arose only when someone first claimed property! Natural man had no need for war."
                },
                {
                    speaker: 'hobbes',
                    text: "And yet here we are, trapped in these tapes, still arguing. Perhaps conflict is simply... human."
                }
            ]
        },

        // Marx vs Locke - Property
        'marx-locke': {
            philosophers: ['marx', 'locke'],
            trigger: ['property', 'equality'],
            exchanges: [
                {
                    speaker: 'marx',
                    text: "Your precious property rights, Locke - they merely justify the theft of labor from those who produce!"
                },
                {
                    speaker: 'locke',
                    text: "Labor is precisely what creates property! When a man mixes his work with nature, the result is rightfully his."
                },
                {
                    speaker: 'marx',
                    text: "And when capitalists appropriate the labor of thousands? Is that also 'mixing work with nature'?"
                },
                {
                    speaker: 'locke',
                    text: "Exploitation corrupts the principle, but the principle itself remains sound. Abolish property, and you abolish liberty."
                }
            ]
        },

        // Nietzsche vs Mill - Morality and happiness
        'nietzsche-mill': {
            philosophers: ['nietzsche', 'mill'],
            trigger: ['individual', 'society'],
            exchanges: [
                {
                    speaker: 'nietzsche',
                    text: "Your utilitarianism, Mill - it reduces humanity to mere calculators of pleasure! Where is greatness in that?"
                },
                {
                    speaker: 'mill',
                    text: "Not all pleasures are equal, Nietzsche. The higher pleasures of intellect and virtue elevate us."
                },
                {
                    speaker: 'nietzsche',
                    text: "And yet you would sacrifice the exceptional individual on the altar of 'the greatest number.' How mediocre!"
                },
                {
                    speaker: 'mill',
                    text: "True individuality flourishes only in a society that protects freedom. Your 'overman' still needs a stage upon which to perform."
                }
            ]
        },

        // Voltaire vs Rousseau - Civilization
        'voltaire-rousseau': {
            philosophers: ['voltaire', 'rousseau'],
            trigger: ['reason', 'nature'],
            exchanges: [
                {
                    speaker: 'voltaire',
                    text: "Jean-Jacques, your praise of savagery makes me want to walk on all fours! Progress is our glory, not our shame."
                },
                {
                    speaker: 'rousseau',
                    text: "Your 'progress' brings inequality, vanity, and endless comparison. The savage knew contentment; we know only envy."
                },
                {
                    speaker: 'voltaire',
                    text: "Contentment in ignorance! I prefer a cultivated mind troubled by thought to a vacant one at peace."
                },
                {
                    speaker: 'rousseau',
                    text: "And yet for all your cultivation, are you happy, Voltaire? Your wit masks a profound discontent."
                }
            ]
        },

        // Arendt vs Marx - Revolution and action
        'arendt-marx': {
            philosophers: ['arendt', 'marx'],
            trigger: ['power', 'democracy'],
            exchanges: [
                {
                    speaker: 'arendt',
                    text: "Karl, your revolution replaces one tyranny with another. Violence cannot found lasting political freedom."
                },
                {
                    speaker: 'marx',
                    text: "The violence of revolution merely answers the structural violence of exploitation. It is not the same thing."
                },
                {
                    speaker: 'arendt',
                    text: "But violence destroys the very plurality that makes political action possible. Power is never the property of one class."
                },
                {
                    speaker: 'marx',
                    text: "When workers act in concert to seize the means of production - is that not political action? Is that not power?"
                }
            ]
        },

        // Mill vs Hobbes - Liberty vs Security
        'mill-hobbes': {
            philosophers: ['mill', 'hobbes'],
            trigger: ['freedom', 'security'],
            exchanges: [
                {
                    speaker: 'mill',
                    text: "Your Leviathan, Hobbes, would crush the very individuality that makes life worth living!"
                },
                {
                    speaker: 'hobbes',
                    text: "And your liberty would leave men defenseless against each other. What good is individuality to the dead?"
                },
                {
                    speaker: 'mill',
                    text: "The harm principle suffices - restrict only those actions that harm others. No absolute sovereign required."
                },
                {
                    speaker: 'hobbes',
                    text: "And who judges what constitutes harm? Without a single judge, each man becomes his own - and conflict returns."
                }
            ]
        },

        // Nietzsche vs Rousseau - Authenticity
        'nietzsche-rousseau': {
            philosophers: ['nietzsche', 'rousseau'],
            trigger: ['virtue', 'individual'],
            exchanges: [
                {
                    speaker: 'nietzsche',
                    text: "You and I both despise the masks society imposes, Jean-Jacques. Yet you flee backward; I surge forward!"
                },
                {
                    speaker: 'rousseau',
                    text: "I seek the authentic self beneath civilization's layers. You seek to become something unprecedented."
                },
                {
                    speaker: 'nietzsche',
                    text: "Your 'authentic self' is another illusion! There is no self to uncover - only a self to create!"
                },
                {
                    speaker: 'rousseau',
                    text: "Creation requires materials. Even your overman is shaped by the very society he claims to transcend."
                }
            ]
        },
    },

    // ========================================
    // THREE-KEY RESONANCES (Debates with choices)
    // ========================================
    resonances: {
        'nature-freedom-state': {
            title: 'The Social Contract',
            description: 'What is the proper relationship between individual and state?',
            philosophers: ['hobbes', 'locke', 'rousseau'],
            positions: [
                {
                    philosopher: 'hobbes',
                    argument: "Surrender natural freedom entirely to the sovereign! Only absolute authority can prevent the war of all against all.",
                    outcome: { order: 2, freedom: -1 }
                },
                {
                    philosopher: 'locke',
                    argument: "Consent to government that protects natural rights! When government violates them, we may rightfully resist.",
                    outcome: { order: 0, freedom: 1 }
                },
                {
                    philosopher: 'rousseau',
                    argument: "Transform individual will into general will! True freedom is found in obeying laws we give ourselves.",
                    outcome: { order: 1, freedom: 0 }
                }
            ]
        },
        'property-equality-power': {
            title: 'Economic Justice',
            description: 'Who should control the means of production?',
            philosophers: ['locke', 'marx', 'mill'],
            positions: [
                {
                    philosopher: 'locke',
                    argument: "Private property, gained through labor, is a natural right! It is the foundation of all other liberties.",
                    outcome: { order: 0, freedom: 2 }
                },
                {
                    philosopher: 'marx',
                    argument: "Collective ownership of the means of production! Only thus can we end exploitation and achieve true equality.",
                    outcome: { order: 2, freedom: -1 }
                },
                {
                    philosopher: 'mill',
                    argument: "Property rights balanced with progressive taxation and inheritance limits - liberty with equality of opportunity.",
                    outcome: { order: 1, freedom: 1 }
                }
            ]
        },
        'expression-democracy-power': {
            title: 'Voice of the People',
            description: 'How should political power be exercised?',
            philosophers: ['voltaire', 'arendt', 'marx'],
            positions: [
                {
                    philosopher: 'voltaire',
                    argument: "Enlightened governance guided by reason! Not mob rule, but rational discourse shaping policy.",
                    outcome: { order: 1, freedom: 1 }
                },
                {
                    philosopher: 'arendt',
                    argument: "Active participation in public spaces! Democracy lives in the ongoing conversation of citizens.",
                    outcome: { order: 0, freedom: 2 }
                },
                {
                    philosopher: 'marx',
                    argument: "Democracy of the workers! Political power must serve the interests of those who actually produce.",
                    outcome: { order: 1, freedom: 0 }
                }
            ]
        },
        'individual-virtue-society': {
            title: 'The Self and Society',
            description: 'What is the relationship between individual excellence and social good?',
            philosophers: ['nietzsche', 'mill', 'rousseau'],
            positions: [
                {
                    philosopher: 'nietzsche',
                    argument: "The exceptional individual owes nothing to the herd! Create your own values and rise above mediocrity!",
                    outcome: { order: -1, freedom: 2 }
                },
                {
                    philosopher: 'mill',
                    argument: "Individual development benefits all! Protect liberty so that human flourishing can reach its highest forms.",
                    outcome: { order: 0, freedom: 1 }
                },
                {
                    philosopher: 'rousseau',
                    argument: "The individual finds true freedom through the general will! Self-interest is a cage; civic virtue liberates.",
                    outcome: { order: 1, freedom: 0 }
                }
            ]
        },
    },

    // ========================================
    // PROFESSOR'S NOTES (Hints and Backstory)
    // ========================================
    professorNotes: [
        {
            id: 'note1',
            title: "Professor's Journal - First Entry",
            text: `March 3rd, 1978

I have made an extraordinary discovery. The tapes in this Mellotron are no ordinary recordings. They contain... voices. Not the strings and choirs I expected, but whispers of great minds.

At first I thought madness had taken me. But the voices are consistent, coherent. They quote their own works. They ARGUE with each other.

I must investigate further.`
        },
        {
            id: 'note2',
            title: "Professor's Journal - The Key",
            text: `April 15th, 1978

The pattern becomes clear! Each key resonates with particular concepts. Play the key for "security" and Hobbes speaks. Play "liberty" and Locke responds.

But the true magic happens when keys are combined. Two keys together create dialogue. Three keys... three keys create something more. A resonance. A debate that demands resolution.

I believe I can free them. But they must first reach consensus.`
        },
        {
            id: 'note3',
            title: "Professor's Journal - The Theory",
            text: `May 28th, 1978

My theory: these philosophers died with their great debates unresolved. Their intellectual energy became trapped, seeking completion.

The Mellotron, with its unique tape mechanism, somehow captured this energy. Each loop contains not sound, but thought itself.

If I can orchestrate their arguments toward synthesis - toward a grand unified political theory - perhaps they can finally rest.

Or perhaps I have simply lost my mind.`
        },
        {
            id: 'note4',
            title: "Diagram: The Harmonic Balance",
            text: `[A hand-drawn diagram showing a spectrum]

ORDER <-------|-------> FREEDOM

Hobbes, Marx         Locke, Mill, Voltaire
(Strong state,       (Individual rights,
collective good)     limited government)

Center: Rousseau, Arendt
(Balance through participation)

The needle must find balance. Too far in either direction and the synthesis fails.`
        },
        {
            id: 'note5',
            title: "Professor's Journal - Final Entry",
            text: `July 7th, 1978

Tonight I attempt the final synthesis. Eight philosophers, eight keys, one chord.

If you are reading this and I am gone, know that I did not fail - I simply joined them. The debates here are eternal, and perhaps that is not such a terrible fate for a philosopher.

To whoever inherits this instrument: find the balance. Let them speak. Listen to their wisdom. And perhaps where I failed, you will succeed.

- Professor Edmund Harwick`
        },
    ],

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

The Professor's work is complete.`,
            philosophyQuote: '"The condition of man is a condition of war of everyone against everyone." - Thomas Hobbes'
        },
        freedom: {
            title: "The Rights of Man",
            philosophy: "Liberty",
            text: `The final chord rings out, and the philosophers fall silent. In the stillness, you understand: they have found peace in plurality.

Locke nods approvingly as he fades. "Natural rights," he murmurs. "They cannot be given, only recognized. You have recognized them."

The Mellotron plays one last note, warm strings echoing, and the spirits disperse into the morning light.

Perhaps liberty is not chaos, but the foundation upon which all else is built. Perhaps individuals can be trusted after all.

The Professor's work is complete.`,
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

The Professor's work is complete - and continues.`,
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

The Professor's work is complete - and its witness remains.`,
            philosophyQuote: '"The sad truth is that most evil is done by people who never make up their minds to be good or evil." - Hannah Arendt'
        }
    },

    // ========================================
    // ITEM INSPECTION TEXT
    // ========================================
    items: {
        notes: {
            title: "The Professor's Notes",
            getText: (noteIndex) => {
                const note = GameData.professorNotes[noteIndex];
                return note ? `${note.title}\n\n${note.text}` : "The remaining pages are too faded to read.";
            }
        },
        books: {
            title: "Old Philosophy Books",
            getText: () => `A collection of leather-bound volumes line the shelf:

• "Leviathan" by Thomas Hobbes (1651)
• "Two Treatises of Government" by John Locke (1689)
• "The Social Contract" by Jean-Jacques Rousseau (1762)
• "Candide" by Voltaire (1759)
• "On Liberty" by John Stuart Mill (1859)
• "Capital" by Karl Marx (1867)
• "Thus Spoke Zarathustra" by Friedrich Nietzsche (1883)
• "The Origins of Totalitarianism" by Hannah Arendt (1951)

Each book has extensive annotations in the margins. The Professor clearly knew these works intimately.`
        },
        tape: {
            title: "Reel-to-Reel Tape Player",
            getText: () => `An old tape recorder sits dusty in the corner. A tape labeled "PROFESSOR HARWICK - FINAL RECORDING" is loaded.

[The tape hisses and crackles...]

"If you're hearing this... you've found my Mellotron. The philosophers within have much to teach us, but they need help. They're trapped in endless debate, unable to find resolution.

Listen to them. Play the keys. Let them speak. When they debate, choose wisely - your choices shape the philosophical balance.

When the balance is found, they may finally rest. Or perhaps... perhaps they'll invite you to join their eternal conversation.

Either way, the music is the key."

[The tape ends]`
        }
    },

    // ========================================
    // CONCEPT TO PHILOSOPHER MAPPING
    // ========================================
    conceptPhilosophers: {
        // Each concept maps to which philosopher is most associated with it
        nature: 'rousseau',
        fear: 'hobbes',
        reason: 'voltaire',
        passion: 'rousseau',
        virtue: 'nietzsche',
        vice: 'hobbes',
        self: 'locke',
        other: 'arendt',
        society: 'marx',
        individual: 'mill',
        freedom: 'mill',
        constraint: 'hobbes',
        state: 'hobbes',
        anarchy: 'nietzsche',
        democracy: 'arendt',
        monarchy: 'hobbes',
        republic: 'voltaire',
        tyranny: 'arendt',
        law: 'locke',
        justice: 'arendt',
        power: 'nietzsche',
        authority: 'hobbes',
        consent: 'locke',
        force: 'marx',
        property: 'locke',
        liberty: 'mill',
        equality: 'marx',
        security: 'hobbes',
        expression: 'voltaire',
        assembly: 'arendt',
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
            'A_C_D',   // Marx + Hobbes + Locke - The State Debate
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
            hint: "Marx + Hobbes + Locke creates The State Debate - three theorists confronting the nature and purpose of political power."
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
