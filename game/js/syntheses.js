/**
 * PHILOSOPHICAL SYNTHESES
 * All 112 content pieces for the note-based philosopher system
 *
 * Structure:
 * - singleNotes: 21 quotes (7 philosophers x 3 octaves)
 * - twoNote: 21 dialogues (all possible pairs)
 * - threeNote: 35 syntheses (all possible trios)
 * - fourNote: 35 grand syntheses (all possible quartets)
 */

const Syntheses = {
    // ========================================
    // SINGLE NOTE QUOTES (7 philosophers x 3 octaves = 21)
    // ========================================
    singleNotes: {
        hobbes: {
            low: {
                text: "In the depths where civilization's foundations crumble, I hear the war of all against all. Down here, only the Leviathan's shadow offers shelter.",
                mood: 'grave'
            },
            mid: {
                text: "Without a common power to keep them all in awe, men live in that condition called war - and such a war as is of every man against every man.",
                mood: 'declarative'
            },
            high: {
                text: "You who play in higher registers - do you not feel the chaos lurking below? Every liberty you cherish hangs by the thread of sovereign power!",
                mood: 'warning'
            }
        },
        locke: {
            low: {
                text: "Even in nature's basement, reason whispers: you are born free. No darkness can extinguish the natural light of understanding.",
                mood: 'reassuring'
            },
            mid: {
                text: "The state of nature has a law of nature to govern it, which obliges everyone: reason, which is that law, teaches all mankind who will but consult it.",
                mood: 'pedagogical'
            },
            high: {
                text: "Rise! For government has no other end but the preservation of property and liberty. When it forgets this, the people may judge for themselves.",
                mood: 'revolutionary'
            }
        },
        rousseau: {
            low: {
                text: "*sighs from the depths* Here, before property, before 'mine' and 'thine,' we knew peace. The savage slept content beneath the stars.",
                mood: 'nostalgic'
            },
            mid: {
                text: "Man is born free, and everywhere he is in chains. One thinks himself the master of others, and still remains a greater slave than they.",
                mood: 'melancholic'
            },
            high: {
                text: "The general will alone can direct the State! Not the will of all - that selfish arithmetic - but what is truly best for the whole!",
                mood: 'passionate'
            }
        },
        voltaire: {
            low: {
                text: "*from the dungeon of the Bastille* Even here I laugh! Superstition breeds in darkness, but wit survives where dogma fears to tread.",
                mood: 'sardonic'
            },
            mid: {
                text: "I may disapprove of what you say, but I will defend to the death your right to say it. Now then - what manner of nonsense are we discussing?",
                mood: 'witty'
            },
            high: {
                text: "Ecrasez l'infame! Crush the infamous thing! Reason must ascend to the highest registers and shatter every superstition!",
                mood: 'triumphant'
            }
        },
        mill: {
            low: {
                text: "Even the quietest note contributes to human flourishing. The worth of a state is the worth of the individuals composing it - every one.",
                mood: 'contemplative'
            },
            mid: {
                text: "Over himself, over his own body and mind, the individual is sovereign. This is not selfishness - it is the foundation of all morality.",
                mood: 'principled'
            },
            high: {
                text: "The only purpose for which power can be rightfully exercised over any member of a civilized community, against his will, is to prevent harm to others!",
                mood: 'emphatic'
            }
        },
        marx: {
            low: {
                text: "Here in the basement of history, the workers toil. Capital accumulates above while misery multiplies below. But the foundation trembles...",
                mood: 'ominous'
            },
            mid: {
                text: "The history of all hitherto existing society is the history of class struggles. Freeman and slave, lord and serf, bourgeois and proletarian.",
                mood: 'analytical'
            },
            high: {
                text: "Workers of the world, unite! You have nothing to lose but your chains! The expropriators shall be expropriated!",
                mood: 'revolutionary'
            }
        },
        nietzsche: {
            low: {
                text: "*laughter echoes from the abyss* If you gaze long into an abyss, the abyss also gazes into you. But have you learned to laugh at it?",
                mood: 'cryptic'
            },
            mid: {
                text: "God is dead. God remains dead. And we have killed him. How shall we comfort ourselves, the murderers of all murderers?",
                mood: 'provocative'
            },
            high: {
                text: "I teach you the Overman! Man is something that shall be overcome. What have you done to overcome him? What is great in man is that he is a bridge!",
                mood: 'exalted'
            }
        }
    },

    // ========================================
    // TWO-NOTE DIALOGUES (21 pairs)
    // Keys: duo_A_B, duo_A_C, etc. (sorted alphabetically)
    // ========================================
    twoNote: {
        'duo_A_B': {
            philosophers: ['marx', 'nietzsche'],
            title: "Collective vs. Individual Will",
            synthesis: {
                opening: {
                    speaker: 'marx',
                    text: "Friedrich, your 'will to power' is bourgeois individualism dressed in philosophical robes! The only true power is collective action!"
                },
                response: {
                    speaker: 'nietzsche',
                    text: "And your collective is a herd of last men, Karl! You would level humanity to its lowest common denominator. The strong must not be sacrificed to the weak!"
                },
                tension: "Two revolutionary visions clash: one through class consciousness, the other through individual transcendence.",
                resolution: "Perhaps both fear the same mediocrity - they merely disagree on the cure."
            }
        },
        'duo_A_C': {
            philosophers: ['marx', 'hobbes'],
            title: "Order and Revolution",
            synthesis: {
                opening: {
                    speaker: 'hobbes',
                    text: "Your revolution, Karl, will merely replace one sovereign with another. The state cannot wither - it is the condition of peace itself!"
                },
                response: {
                    speaker: 'marx',
                    text: "Your Leviathan is the instrument of class oppression, Thomas! When classes dissolve, the state loses its function. It does not wither - it becomes unnecessary."
                },
                tension: "Both see the state as essential - one to prevent chaos, the other to enforce class rule.",
                resolution: "They agree on power's reality. They disagree on whether it can ever be transcended."
            }
        },
        'duo_A_D': {
            philosophers: ['marx', 'locke'],
            title: "Property and Theft",
            synthesis: {
                opening: {
                    speaker: 'marx',
                    text: "Property is theft, John! Your labor theory of value - I've taken it to its logical conclusion, and it indicts your entire system!"
                },
                response: {
                    speaker: 'locke',
                    text: "You've twisted it, Karl. I said labor creates property - not that wage labor means theft! The worker consents to exchange."
                },
                tension: "The same principle, weaponized differently: labor mixing with nature, or labor alienated from its product.",
                resolution: "Both agree labor is sacred. They disagree violently on what follows."
            }
        },
        'duo_A_E': {
            philosophers: ['marx', 'rousseau'],
            title: "Two Critics of Property",
            synthesis: {
                opening: {
                    speaker: 'rousseau',
                    text: "Karl, we both see how property corrupts. But you want to abolish it through industry - the very engine of corruption!"
                },
                response: {
                    speaker: 'marx',
                    text: "And you, Jean-Jacques, would have us return to some pastoral fantasy! We cannot go back. We must go through capitalism to what lies beyond."
                },
                tension: "Two paths from the same diagnosis: backward to nature, or forward through revolution.",
                resolution: "Perhaps the corruption lies neither in property nor industry, but in human nature itself - or its absence."
            }
        },
        'duo_A_F': {
            philosophers: ['marx', 'voltaire'],
            title: "Enlightenment and Revolution",
            synthesis: {
                opening: {
                    speaker: 'voltaire',
                    text: "My dear Karl, I fought superstition with wit - you fight capital with manifestos. Which of us truly changed the world?"
                },
                response: {
                    speaker: 'marx',
                    text: "You mocked the priests while dining with kings! Your enlightenment was for the bourgeoisie. Mine is for those who actually labor."
                },
                tension: "Enlightenment from above versus revolution from below.",
                resolution: "Perhaps change requires both the pen and the picket line."
            }
        },
        'duo_A_G': {
            philosophers: ['marx', 'mill'],
            title: "The Greatest Good",
            synthesis: {
                opening: {
                    speaker: 'mill',
                    text: "Karl, we both want human flourishing! But your collective obliterates the very individuals who must flourish!"
                },
                response: {
                    speaker: 'marx',
                    text: "Your 'individuals' are already obliterated - alienated from their labor, their species-being, each other! I would restore them!"
                },
                tension: "Utility for the many versus liberation of the class. Both claim to serve humanity.",
                resolution: "Perhaps they speak of different humanities - one that counts heads, one that counts hands."
            }
        },
        'duo_B_C': {
            philosophers: ['nietzsche', 'hobbes'],
            title: "Leviathan and Overman",
            synthesis: {
                opening: {
                    speaker: 'hobbes',
                    text: "Your Overman, Friedrich - would he not destroy the very order that allows civilization to exist?"
                },
                response: {
                    speaker: 'nietzsche',
                    text: "Your civilization, Thomas, is a cage for the spirit! The Overman does not destroy order - he creates new values beyond your petty securities."
                },
                tension: "Security against greatness. The herd protected versus the individual unleashed.",
                resolution: "Perhaps both see humanity clearly - one its weakness, the other its potential."
            }
        },
        'duo_B_D': {
            philosophers: ['nietzsche', 'locke'],
            title: "Natural Rights vs. Created Values",
            synthesis: {
                opening: {
                    speaker: 'locke',
                    text: "Natural rights exist independent of human will, Friedrich. They are discovered, not created."
                },
                response: {
                    speaker: 'nietzsche',
                    text: "There is nothing 'natural' about your rights, John! They are Christian morality in secular dress. All values are created - the question is by whom."
                },
                tension: "Rights as eternal truths versus rights as noble lies.",
                resolution: "Perhaps the question is not whether rights are 'natural' but whether believing so makes us better."
            }
        },
        'duo_B_E': {
            philosophers: ['nietzsche', 'rousseau'],
            title: "Authenticity Wars",
            synthesis: {
                opening: {
                    speaker: 'rousseau',
                    text: "Friedrich, we both despise the masks society forces us to wear. But you would become something new - I seek what we already were."
                },
                response: {
                    speaker: 'nietzsche',
                    text: "Your 'authentic self' is the greatest mask of all, Jean-Jacques! There is no self to find - only one to create! Your nostalgia is weakness dressed as virtue."
                },
                tension: "The authentic self: discovered in nature's mirror, or forged in will's furnace?",
                resolution: "Both agree: society corrupts. They walk opposite directions from civilization's grave."
            }
        },
        'duo_B_F': {
            philosophers: ['nietzsche', 'voltaire'],
            title: "The Satirist and the Prophet",
            synthesis: {
                opening: {
                    speaker: 'voltaire',
                    text: "*adjusting spectacles* So, young Friedrich, you've killed God. Congratulations. I spent my whole life mocking His supposed servants, and here you come with a funeral announcement. Tell me - was it quick?"
                },
                response: {
                    speaker: 'nietzsche',
                    text: "*wild-eyed* Quick? QUICK? It took two thousand years of Christianity slowly poisoning itself! And you - you court jester of the Enlightenment - you were the gravedigger who thought he was just gardening!"
                },
                tension: "Two iconoclasts who destroyed more than they built, arguing about what comes after the demolition.",
                resolution: "Voltaire laughs. Nietzsche fumes. Somewhere, the ghost of Enlightenment reason coughs politely."
            }
        },
        'duo_B_G': {
            philosophers: ['nietzsche', 'mill'],
            title: "Utility vs. Greatness",
            synthesis: {
                opening: {
                    speaker: 'mill',
                    text: "Friedrich, surely you must see that human happiness is the only rational foundation for ethics!"
                },
                response: {
                    speaker: 'nietzsche',
                    text: "Happiness! The goal of English shopkeepers! What of greatness, John? What of tragedy that ennobles? Your utility creates only comfortable last men."
                },
                tension: "The greatest happiness for the greatest number versus the highest achievement of the exceptional few.",
                resolution: "Mill calculates contentment. Nietzsche demands magnificence. Neither asks if both are possible."
            }
        },
        'duo_C_D': {
            philosophers: ['hobbes', 'locke'],
            title: "The Social Contract Debate",
            synthesis: {
                opening: {
                    speaker: 'hobbes',
                    text: "Ah, John! Still peddling your fantasy of reasonable men in nature? Without fear, without the sword - what stops them from tearing each other apart?"
                },
                response: {
                    speaker: 'locke',
                    text: "Thomas, your pessimism blinds you. Reason is not a thin veneer over brutishness - it is our essence. Men can covenant without a Leviathan breathing down their necks."
                },
                tension: "Two visions of the social contract: born from fear, or born from reason.",
                resolution: "Yet both agree: some covenant is necessary. The question is its terms."
            }
        },
        'duo_C_E': {
            philosophers: ['hobbes', 'rousseau'],
            title: "The State of Nature",
            synthesis: {
                opening: {
                    speaker: 'rousseau',
                    text: "Thomas, you paint natural man as a wolf! But it was YOUR precious civilization that taught him to be one."
                },
                response: {
                    speaker: 'hobbes',
                    text: "Romantic fool! Your 'noble savage' is a fever dream. Remove society's constraints and watch your gentle lambs become wolves."
                },
                tension: "Two visions of our origins: war of all against all, or innocent solitude corrupted.",
                resolution: "Perhaps neither remembered - they only imagined."
            }
        },
        'duo_C_F': {
            philosophers: ['hobbes', 'voltaire'],
            title: "Fear vs. Wit",
            synthesis: {
                opening: {
                    speaker: 'voltaire',
                    text: "Thomas, you would govern by fear. I prefer to govern by ridicule. Which is more effective?"
                },
                response: {
                    speaker: 'hobbes',
                    text: "Ridicule only works when people are safe enough to laugh! Without the sovereign's fear, your witty salon becomes a battlefield."
                },
                tension: "The pen or the sword? Perhaps the pen requires the sword's protection.",
                resolution: "Voltaire laughs at tyrants. Hobbes asks who protects him while he laughs."
            }
        },
        'duo_C_G': {
            philosophers: ['hobbes', 'mill'],
            title: "Security vs. Liberty",
            synthesis: {
                opening: {
                    speaker: 'hobbes',
                    text: "Your liberty, John Stuart, is a luxury that only sovereign power makes possible. Without security, there is no freedom to enjoy."
                },
                response: {
                    speaker: 'mill',
                    text: "And yet your sovereign becomes the very threat we need protection from! Security purchased with liberty is no security at all."
                },
                tension: "The eternal balance: how much freedom for how much safety?",
                resolution: "Perhaps neither is absolute. Perhaps both must be negotiated, generation by generation."
            }
        },
        'duo_D_E': {
            philosophers: ['locke', 'rousseau'],
            title: "Two Liberties",
            synthesis: {
                opening: {
                    speaker: 'locke',
                    text: "Jean-Jacques, we both champion liberty, yet mean such different things by it!"
                },
                response: {
                    speaker: 'rousseau',
                    text: "Your liberty is the freedom to own, John. Mine is the freedom from ownership - from the very comparisons property forces upon us."
                },
                tension: "Liberty to possess versus liberty from possession. Property as freedom's condition or its enemy.",
                resolution: "Perhaps there are liberties in tension - and choosing is the burden of politics."
            }
        },
        'duo_D_F': {
            philosophers: ['locke', 'voltaire'],
            title: "Rights and Ridicule",
            synthesis: {
                opening: {
                    speaker: 'locke',
                    text: "You mock the powerful with such skill, Voltaire. But mockery alone cannot establish rights."
                },
                response: {
                    speaker: 'voltaire',
                    text: "And your careful treatises gather dust while my pamphlets topple bishops! Sometimes laughter accomplishes what logic cannot."
                },
                tension: "The philosopher's careful argument versus the satirist's devastating wit.",
                resolution: "Perhaps revolution needs both - the idea and the ridicule that makes it acceptable."
            }
        },
        'duo_D_G': {
            philosophers: ['locke', 'mill'],
            title: "The Liberty Lineage",
            synthesis: {
                opening: {
                    speaker: 'locke',
                    text: "I planted the seed, John Stuart. Natural liberty, limited government, consent of the governed."
                },
                response: {
                    speaker: 'mill',
                    text: "And I pruned the overgrowth. Your natural rights needed the harm principle - a clear line against both tyranny and chaos."
                },
                tension: "Two centuries of liberal thought in conversation.",
                resolution: "The student refines the master. The tradition evolves."
            }
        },
        'duo_E_F': {
            philosophers: ['rousseau', 'voltaire'],
            title: "The Civilized Quarrel",
            synthesis: {
                opening: {
                    speaker: 'voltaire',
                    text: "My dear Jean-Jacques, I received your book against the human race. Never has so much wit been used to make us beasts. Reading you makes one want to walk on all fours."
                },
                response: {
                    speaker: 'rousseau',
                    text: "*coldly* And yet you, Monsieur, will dine tonight with those who oppress the very people you pretend to champion. My wilderness is more honest than your salon."
                },
                tension: "Two giants of the Enlightenment who despised each other - and perhaps themselves.",
                resolution: "Progress through reason or return to nature? The debate outlived them both."
            }
        },
        'duo_E_G': {
            philosophers: ['rousseau', 'mill'],
            title: "General Will vs. Individual",
            synthesis: {
                opening: {
                    speaker: 'rousseau',
                    text: "John Stuart, your individual liberty is selfishness made respectable. The general will transcends such petty concerns!"
                },
                response: {
                    speaker: 'mill',
                    text: "And who determines this 'general will,' Jean-Jacques? The moment you force someone to be free, you have become the tyrant."
                },
                tension: "The collective good versus individual sovereignty. Democracy's deepest dilemma.",
                resolution: "Perhaps the general will must somehow include the dissenter - or it becomes mere majority tyranny."
            }
        },
        'duo_F_G': {
            philosophers: ['voltaire', 'mill'],
            title: "Expression's Champions",
            synthesis: {
                opening: {
                    speaker: 'voltaire',
                    text: "You systematized what I merely practiced, John Stuart. Free speech not as privilege but as principle."
                },
                response: {
                    speaker: 'mill',
                    text: "And yet principle needs practice. Your pamphlets showed that ideas must sometimes be smuggled past the censor in jest."
                },
                tension: "Theory and practice of free expression across two centuries.",
                resolution: "Both knew: the truth requires no protection from challenge - only from silence."
            }
        }
    },

    // ========================================
    // THREE-NOTE SYNTHESES (35 combinations)
    // Keys: trio_A_B_C, etc. (sorted alphabetically)
    // ========================================
    threeNote: {
        'trio_A_B_C': {
            philosophers: ['marx', 'nietzsche', 'hobbes'],
            title: "Will to Total Power",
            arendtAppears: true,
            synthesis: {
                preamble: "Three visions of power converge - and something darker emerges.",
                exchanges: [
                    { speaker: 'hobbes', text: "The Leviathan demands total obedience - but only to prevent total war!" },
                    { speaker: 'marx', text: "The dictatorship of the proletariat demands total transformation - but only to end all dictatorship!" },
                    { speaker: 'nietzsche', text: "You both speak of 'total' - but neither dares to embrace the will to power itself!" }
                ],
                arendtEntry: {
                    text: "A new voice cuts through, cold with the weight of witness.",
                    line: "Gentlemen, I have seen where the will to totality leads. The camps were not aberrations but logical conclusions. When power becomes total, humanity itself becomes superfluous."
                },
                climax: "Three paths to absolute power - and a witness who has seen where they lead.",
                synthesis: "Perhaps the warning is not against power, but against totality itself."
            }
        },
        'trio_A_C_E': {
            philosophers: ['marx', 'hobbes', 'rousseau'],
            title: "Origins of Oppression",
            arendtAppears: true,
            synthesis: {
                preamble: "Where does oppression begin? Three answers from three centuries.",
                exchanges: [
                    { speaker: 'hobbes', text: "Without the sovereign, men oppress each other naturally. The state is the cure, not the disease!" },
                    { speaker: 'rousseau', text: "The state IS the disease! Oppression began the moment someone said 'this is mine' and found fools enough to believe him." },
                    { speaker: 'marx', text: "You both miss the material base! Oppression arises from the relations of production - neither nature nor ideas, but economic reality." }
                ],
                arendtEntry: {
                    text: "A measured voice enters the debate.",
                    line: "You argue about origins as if oppression were a puzzle to be solved. I have seen its face. It needs no single origin - only isolation, terror, and the destruction of the space between us."
                },
                climax: "The question of origins meets the reality of consequences.",
                synthesis: "Perhaps asking 'where did oppression begin?' matters less than asking 'how do we end it now?'"
            }
        },
        'trio_A_C_G': {
            philosophers: ['marx', 'hobbes', 'mill'],
            title: "The Totalitarian Temptation",
            arendtAppears: true,
            synthesis: {
                preamble: "Where absolute sovereignty meets revolutionary collective and threatened individual...",
                exchanges: [
                    { speaker: 'hobbes', text: "The Leviathan demands total obedience - but only to prevent total war!" },
                    { speaker: 'marx', text: "The dictatorship of the proletariat demands total transformation - but only to end all dictatorship!" },
                    { speaker: 'mill', text: "You both frighten me. Total obedience, total transformation - where is the individual in your totalities?" }
                ],
                arendtEntry: {
                    text: "The 20th century enters the room, uninvited but unavoidable.",
                    line: "Gentlemen, I have seen where your totalities lead. Not in theory - in practice. The total state does not prevent chaos - it perfects it. It does not end struggle - it atomizes humanity until struggle becomes impossible."
                },
                climax: "Theory meets testimony. Abstractions meet consequences.",
                synthesis: "The totalitarian temptation lies dormant in every philosophy that imagines it can perfect humanity."
            }
        },
        'trio_B_C_F': {
            philosophers: ['nietzsche', 'hobbes', 'voltaire'],
            title: "Reason and Its Enemies",
            arendtAppears: true,
            synthesis: {
                preamble: "What remains when reason confronts its limits and its critics?",
                exchanges: [
                    { speaker: 'voltaire', text: "Reason is our only light! Trust it utterly - it dispels all superstition!" },
                    { speaker: 'hobbes', text: "Reason without enforcement is mere wind. Men can reason their way to any conclusion that serves their appetite." },
                    { speaker: 'nietzsche', text: "Your Reason is just another idol! I philosophize with a hammer - and your Enlightenment is next." }
                ],
                arendtEntry: {
                    text: "A voice that has seen reason's limits speaks.",
                    line: "Reason can be made to serve any master. I have seen bureaucracies of murder run with perfect rationality. The question is not whether to reason, but about what - and with whom."
                },
                climax: "Reason defended, instrumentalized, and demolished - then reconsidered.",
                synthesis: "Perhaps reason needs not defense but direction - the question is always: reason toward what end?"
            }
        },
        'trio_C_D_E': {
            philosophers: ['hobbes', 'locke', 'rousseau'],
            title: "The Social Contract Summit",
            arendtAppears: false,
            synthesis: {
                preamble: "The three architects of social contract theory face each other across the centuries.",
                exchanges: [
                    { speaker: 'hobbes', text: "We leave nature because it is INTOLERABLE! Solitary, poor, nasty, brutish, short - these were not metaphors but lived reality." },
                    { speaker: 'locke', text: "Intolerable? Thomas, you project civilization's violence onto nature. In the state of nature, reason guided us to peace." },
                    { speaker: 'rousseau', text: "*bitterly* You both begin too late! Your 'state of nature' already contains property, competition, comparison. The TRUE natural state was peaceful solitude. We should never have left." }
                ],
                climax: "Three contracts, three motives: fear, reason, and the suspicion that no contract was ever needed.",
                synthesis: "Yet all three admit: once we've tasted society, there's no going back. The question becomes not 'why did we leave?' but 'how shall we live together now?'"
            }
        },
        'trio_C_D_F': {
            philosophers: ['hobbes', 'locke', 'voltaire'],
            title: "Power, Rights, and Ridicule",
            arendtAppears: false,
            synthesis: {
                preamble: "The absolutist, the liberal, and the satirist walk into a salon...",
                exchanges: [
                    { speaker: 'voltaire', text: "*sipping wine* Gentlemen, you both write such serious treatises! One demands a tyrant, the other justifies rebellion. I merely suggest we laugh at both." },
                    { speaker: 'hobbes', text: "Laughter does not prevent civil war, Monsieur!" },
                    { speaker: 'locke', text: "But ridicule can prevent tyranny without bloodshed. Perhaps Voltaire's pen is mightier than both our swords." }
                ],
                climax: "Is wit a weapon or a white flag?",
                synthesis: "Power fears laughter more than arguments. The pen that mocks may accomplish what philosophical treatises cannot."
            }
        },
        'trio_D_E_F': {
            philosophers: ['locke', 'rousseau', 'voltaire'],
            title: "The Enlightenment Debate",
            arendtAppears: false,
            synthesis: {
                preamble: "Three voices of the Age of Reason - who agreed on almost nothing.",
                exchanges: [
                    { speaker: 'voltaire', text: "Reason and progress! We advance from darkness to light!" },
                    { speaker: 'rousseau', text: "Your 'progress' is merely corruption with better manners. We advance from innocence to misery!" },
                    { speaker: 'locke', text: "Gentlemen, perhaps the question is not progress or regress, but how to preserve what is good in both nature and society." }
                ],
                climax: "Three Enlightenment thinkers who disagree on what enlightenment means.",
                synthesis: "Perhaps the Enlightenment was never one thing, but an argument - and the argument continues."
            }
        },
        'trio_D_E_G': {
            philosophers: ['locke', 'rousseau', 'mill'],
            title: "The Liberty Lineage",
            arendtAppears: false,
            synthesis: {
                preamble: "Three centuries of freedom's philosophy in conversation.",
                exchanges: [
                    { speaker: 'locke', text: "I planted the seed: natural liberty, limited government, consent of the governed." },
                    { speaker: 'rousseau', text: "I watered it with paradox: to be truly free, we must sometimes be forced to be free. The general will liberates." },
                    { speaker: 'mill', text: "I pruned your overgrowth, Jean-Jacques. Liberty requires only one limit: no harm to others. The rest is tyranny, however well-intentioned." }
                ],
                climax: "Freedom's tree has grown strange branches. Which shall we prune?",
                synthesis: "From natural rights to general will to harm principle - liberty evolves, each generation correcting the last."
            }
        },
        'trio_D_F_G': {
            philosophers: ['locke', 'voltaire', 'mill'],
            title: "The Public Sphere",
            arendtAppears: true,
            synthesis: {
                preamble: "Three champions of free expression and public debate.",
                exchanges: [
                    { speaker: 'locke', text: "Rights of expression must be protected by law - they are natural endowments of every rational being." },
                    { speaker: 'voltaire', text: "And exercised vigorously! Mock the powerful, challenge the orthodox, let no sacred cow go unkicked!" },
                    { speaker: 'mill', text: "But protected even for the unpopular - especially for the unpopular. Truth emerges from collision of opinions, not suppression." }
                ],
                arendtEntry: {
                    text: "A voice that has theorized the public realm joins them.",
                    line: "You speak of speech, but what of action? The public sphere is not merely where we talk, but where we appear to each other as who we are - where we act together to create something new."
                },
                climax: "Expression defended - then expanded to include political action itself.",
                synthesis: "The public sphere is not just protection from power, but the space where power is created anew."
            }
        },
        'trio_E_F_G': {
            philosophers: ['rousseau', 'voltaire', 'mill'],
            title: "Democratic Voice",
            arendtAppears: true,
            synthesis: {
                preamble: "What gives the people voice? Three theories of democratic expression.",
                exchanges: [
                    { speaker: 'rousseau', text: "The general will must speak as one - not the will of all, that selfish arithmetic, but the common good itself!" },
                    { speaker: 'voltaire', text: "One voice? Tyranny by another name! Let a thousand voices contend - truth emerges from the clash." },
                    { speaker: 'mill', text: "Both liberty to speak AND protection for the minority voice. Democracy dies when dissent is silenced." }
                ],
                arendtEntry: {
                    text: "A voice that has seen democracies fail adds perspective.",
                    line: "Democracy is not merely voting or speaking. It is the capacity to begin - to act in concert, to create something that did not exist before. When that capacity dies, elections become mere rituals."
                },
                climax: "Voice, vote, and action - what truly makes democracy live?",
                synthesis: "Perhaps democratic voice is not just expression but creation - the capacity to begin anew together."
            }
        },
        'trio_A_B_G': {
            philosophers: ['marx', 'nietzsche', 'mill'],
            title: "The Individual and the Mass",
            arendtAppears: false,
            synthesis: {
                preamble: "Three radically different visions of human flourishing collide.",
                exchanges: [
                    { speaker: 'marx', text: "The individual is a bourgeois fiction! True human development requires species-being - collective consciousness!" },
                    { speaker: 'nietzsche', text: "Collective consciousness? Herd mentality! The mass drags down the exceptional. Only the individual creates value!" },
                    { speaker: 'mill', text: "You're both half-right and entirely wrong. Individuals flourish within society - neither absorbed by it nor against it." }
                ],
                climax: "The self: dissolved in collective, exalted above herd, or balanced between?",
                synthesis: "Perhaps the individual and collective are not enemies but dance partners, each making the other possible."
            }
        },
        'trio_A_B_D': {
            philosophers: ['marx', 'nietzsche', 'locke'],
            title: "Rights, Power, and Revolution",
            arendtAppears: false,
            synthesis: {
                preamble: "Three visions of human potential clash: natural rights, will to power, and collective liberation.",
                exchanges: [
                    { speaker: 'locke', text: "Every person is born with natural rights - life, liberty, property. These exist before any state or collective!" },
                    { speaker: 'nietzsche', text: "Your 'natural rights' are convenient fictions, John! There is only the will to power - the drive to overcome and create." },
                    { speaker: 'marx', text: "You both miss the point! Rights without material equality are empty promises. Power without class consciousness is mere ego." }
                ],
                climax: "Individual rights, individual will, collective power - three languages for human freedom.",
                synthesis: "Perhaps each captures a dimension the others miss: Locke the legal, Nietzsche the personal, Marx the economic."
            }
        },
        'trio_A_B_E': {
            philosophers: ['marx', 'nietzsche', 'rousseau'],
            title: "The Corruption Debate",
            arendtAppears: false,
            synthesis: {
                preamble: "Three thinkers who saw society as corrupting - but disagreed on everything else.",
                exchanges: [
                    { speaker: 'rousseau', text: "Civilization corrupts our natural goodness! We were born free but everywhere are in chains." },
                    { speaker: 'marx', text: "Not civilization, Jean-Jacques - capitalism! The chains are economic, not metaphysical." },
                    { speaker: 'nietzsche', text: "You both want to return to some imagined innocence! I say: embrace the corruption, overcome it, become something greater!" }
                ],
                climax: "Three diagnoses of the human condition, three incompatible cures.",
                synthesis: "They agree we are sick. The treatment plans could not be more different."
            }
        },
        'trio_A_B_F': {
            philosophers: ['marx', 'nietzsche', 'voltaire'],
            title: "Critics of the Old Order",
            arendtAppears: false,
            synthesis: {
                preamble: "Three demolition experts of traditional authority meet in the rubble.",
                exchanges: [
                    { speaker: 'voltaire', text: "I demolished superstition with wit! Ecrasez l'infame - crush the infamous thing!" },
                    { speaker: 'nietzsche', text: "You demolished the church but kept its morality, Voltaire. God is dead, but his shadow lingers in your 'reason.'" },
                    { speaker: 'marx', text: "You both attack symptoms! Religion, morality - these are superstructure. Change the economic base and they crumble on their own." }
                ],
                climax: "Three hammers, three targets: superstition, morality, capitalism.",
                synthesis: "Perhaps the old order had more load-bearing walls than any of them realized."
            }
        },
        'trio_A_C_D': {
            philosophers: ['marx', 'hobbes', 'locke'],
            title: "The State Debate",
            arendtAppears: true,
            synthesis: {
                preamble: "Three theorists of the state confront each other across the centuries.",
                exchanges: [
                    { speaker: 'hobbes', text: "The state is our salvation from the war of all against all! Without the Leviathan, chaos!" },
                    { speaker: 'locke', text: "The state exists only to protect natural rights, Thomas. When it exceeds that mandate, we may resist." },
                    { speaker: 'marx', text: "You both mystify the state! It is simply the executive committee of the ruling class - nothing more." }
                ],
                arendtEntry: {
                    text: "A voice that has seen states become monstrous speaks.",
                    line: "The state can protect or devour. What matters is the space it leaves for political action - for citizens to appear to each other as equals."
                },
                climax: "Salvation, servant, or instrument of oppression?",
                synthesis: "The state is all of these - the question is which face it shows to whom."
            }
        },
        'trio_A_C_F': {
            philosophers: ['marx', 'hobbes', 'voltaire'],
            title: "Power and Its Critics",
            arendtAppears: false,
            synthesis: {
                preamble: "The absolutist, the revolutionary, and the satirist debate the nature of power.",
                exchanges: [
                    { speaker: 'hobbes', text: "Power must be absolute and indivisible! Divided sovereignty is no sovereignty at all." },
                    { speaker: 'voltaire', text: "Absolute power corrupts absolutely, Thomas. Better to mock tyrants than to justify them." },
                    { speaker: 'marx', text: "You both miss the real power - economic power! Political tyranny is merely its servant." }
                ],
                climax: "Absolute sovereignty, enlightened criticism, economic revolution.",
                synthesis: "Each sees a different face of power - and fears a different abuse."
            }
        },
        'trio_A_D_E': {
            philosophers: ['marx', 'locke', 'rousseau'],
            title: "Property and Its Discontents",
            arendtAppears: false,
            synthesis: {
                preamble: "Three thinkers who wrestled with property - its origins, its justice, its future.",
                exchanges: [
                    { speaker: 'locke', text: "Property arises from labor mixing with nature. It is a natural right, predating any government!" },
                    { speaker: 'rousseau', text: "The first person who fenced land and called it 'mine' was the true founder of inequality and misery." },
                    { speaker: 'marx', text: "You're both right! Property did arise from labor - but now capital expropriates that labor. The expropriators must be expropriated!" }
                ],
                climax: "Natural right, original sin, or theft to be reclaimed?",
                synthesis: "Property is all of these - its meaning depends on who holds it and how it was gained."
            }
        },
        'trio_A_D_F': {
            philosophers: ['marx', 'locke', 'voltaire'],
            title: "Enlightenment and Revolution",
            arendtAppears: false,
            synthesis: {
                preamble: "Two Enlightenment thinkers meet their radical heir.",
                exchanges: [
                    { speaker: 'locke', text: "Reason shows us natural rights exist. Government must be limited to protect them." },
                    { speaker: 'voltaire', text: "Reason shows us superstition is absurd! Free the mind and society will follow." },
                    { speaker: 'marx', text: "Your reason freed the bourgeoisie - not humanity! Real enlightenment requires material transformation, not just ideas." }
                ],
                climax: "Did the Enlightenment complete itself, or did it stop halfway?",
                synthesis: "Perhaps every enlightenment creates new shadows it cannot see."
            }
        },
        'trio_A_D_G': {
            philosophers: ['marx', 'locke', 'mill'],
            title: "Liberty and Equality",
            arendtAppears: false,
            synthesis: {
                preamble: "The great tension of modern politics: can we have both freedom and equality?",
                exchanges: [
                    { speaker: 'locke', text: "Liberty comes first! Secure property rights and natural freedom - equality follows from equal rights." },
                    { speaker: 'mill', text: "Liberty must be protected even from majority tyranny. But we can soften inequality through reform." },
                    { speaker: 'marx', text: "Your 'liberty' protects the freedom of capital to exploit! True liberty requires equality of condition, not just formal rights." }
                ],
                climax: "Three visions of how freedom and equality relate.",
                synthesis: "Perhaps the question is not which comes first, but how to hold both in productive tension."
            }
        },
        'trio_A_E_F': {
            philosophers: ['marx', 'rousseau', 'voltaire'],
            title: "The Enlightenment's Children",
            arendtAppears: false,
            synthesis: {
                preamble: "Two who embodied the Enlightenment and one who sought to transcend it.",
                exchanges: [
                    { speaker: 'voltaire', text: "Progress through reason! We advance from darkness to light, from superstition to science!" },
                    { speaker: 'rousseau', text: "Your 'progress' makes us miserable! The savage was happier than your philosophe." },
                    { speaker: 'marx', text: "You both remain in the realm of ideas. Real progress requires transforming the material conditions of life!" }
                ],
                climax: "Progress, regress, or dialectical transformation?",
                synthesis: "Perhaps the Enlightenment planted seeds it could not harvest."
            }
        },
        'trio_A_E_G': {
            philosophers: ['marx', 'rousseau', 'mill'],
            title: "The Social Question",
            arendtAppears: false,
            synthesis: {
                preamble: "Three visions of how society should be organized for human flourishing.",
                exchanges: [
                    { speaker: 'rousseau', text: "The general will must guide society! Not the selfish will of all, but what is truly best for everyone." },
                    { speaker: 'mill', text: "Society must protect individual liberty above all. The general will can become tyranny of the majority." },
                    { speaker: 'marx', text: "You argue about political forms while ignoring economic reality! Who owns the means of production determines everything." }
                ],
                climax: "General will, individual liberty, or class power?",
                synthesis: "Each fears a different tyranny - of the individual, of the majority, of capital."
            }
        },
        'trio_A_F_G': {
            philosophers: ['marx', 'voltaire', 'mill'],
            title: "Freedom of Thought and Action",
            arendtAppears: false,
            synthesis: {
                preamble: "Three champions of freedom debate what freedom truly requires.",
                exchanges: [
                    { speaker: 'voltaire', text: "Freedom of thought is everything! Let ideas compete in the marketplace of reason." },
                    { speaker: 'mill', text: "Freedom to think AND to live as one chooses - the harm principle is the only limit." },
                    { speaker: 'marx', text: "Freedom to think while starving is no freedom! Material conditions must change for thought to be truly free." }
                ],
                climax: "Freedom of mind, freedom of action, freedom from want.",
                synthesis: "Perhaps genuine freedom requires all three - and they support each other."
            }
        },
        'trio_B_C_D': {
            philosophers: ['nietzsche', 'hobbes', 'locke'],
            title: "Human Nature Unveiled",
            arendtAppears: false,
            synthesis: {
                preamble: "Three very different views of what humans fundamentally are.",
                exchanges: [
                    { speaker: 'hobbes', text: "Humans are driven by fear and self-interest. Without restraint, life is war." },
                    { speaker: 'locke', text: "Humans are rational beings capable of recognizing natural law. We can live in peace." },
                    { speaker: 'nietzsche', text: "You both describe the herd! Some humans are capable of greatness - of overcoming these petty drives entirely." }
                ],
                climax: "Fearful beast, rational agent, or potential Overman?",
                synthesis: "Perhaps we are all three - and which emerges depends on circumstances."
            }
        },
        'trio_B_C_E': {
            philosophers: ['nietzsche', 'hobbes', 'rousseau'],
            title: "Before Civilization",
            arendtAppears: false,
            synthesis: {
                preamble: "Three portraits of humanity before society - radically incompatible.",
                exchanges: [
                    { speaker: 'hobbes', text: "In the state of nature, life was solitary, poor, nasty, brutish, and short!" },
                    { speaker: 'rousseau', text: "Nonsense! Natural man was peaceful, solitary, and content. Society corrupted him." },
                    { speaker: 'nietzsche', text: "You both romanticize the past - one as hell, one as paradise. The only direction is forward, toward the Overman!" }
                ],
                climax: "Hell, paradise, or irrelevant prehistory?",
                synthesis: "Perhaps the 'state of nature' reveals more about the philosopher than about nature."
            }
        },
        'trio_B_C_G': {
            philosophers: ['nietzsche', 'hobbes', 'mill'],
            title: "Order and Excellence",
            arendtAppears: false,
            synthesis: {
                preamble: "Security versus greatness versus individual flourishing.",
                exchanges: [
                    { speaker: 'hobbes', text: "Order is the precondition of everything! Without security, no civilization, no excellence." },
                    { speaker: 'nietzsche', text: "Your order is a cage for mediocrity! Great individuals must break free of the herd's constraints." },
                    { speaker: 'mill', text: "Order that crushes individuality defeats its purpose. We need enough security for individuals to flourish, no more." }
                ],
                climax: "Total security, radical freedom, or the careful balance?",
                synthesis: "Perhaps the question is not how much order, but what kind - order that enables or order that constrains."
            }
        },
        'trio_B_D_E': {
            philosophers: ['nietzsche', 'locke', 'rousseau'],
            title: "The Authentic Self",
            arendtAppears: false,
            synthesis: {
                preamble: "Three seekers of authenticity who found very different answers.",
                exchanges: [
                    { speaker: 'locke', text: "The self is defined by continuity of consciousness and memory. Reason reveals who we truly are." },
                    { speaker: 'rousseau', text: "The true self lies beneath social masks. Strip away civilization and find natural goodness." },
                    { speaker: 'nietzsche', text: "There is no 'true self' to find! You must CREATE yourself - become who you are through will!" }
                ],
                climax: "Discovered through reason, uncovered beneath society, or created through will?",
                synthesis: "Perhaps the self is all of these - found, revealed, and made simultaneously."
            }
        },
        'trio_B_D_F': {
            philosophers: ['nietzsche', 'locke', 'voltaire'],
            title: "Reason and Its Limits",
            arendtAppears: false,
            synthesis: {
                preamble: "Two champions of reason meet their great critic.",
                exchanges: [
                    { speaker: 'locke', text: "Reason is the candle God set up in us. It reveals natural law and guides moral life." },
                    { speaker: 'voltaire', text: "Reason demolishes superstition! It is humanity's greatest weapon against tyranny and ignorance." },
                    { speaker: 'nietzsche', text: "Your Reason is a new idol, a new god! You've killed the old gods only to worship logic. I philosophize with a hammer!" }
                ],
                climax: "Divine gift, liberating weapon, or another prison?",
                synthesis: "Perhaps reason is a tool - and every tool can become a cage if we forget we're holding it."
            }
        },
        'trio_B_D_G': {
            philosophers: ['nietzsche', 'locke', 'mill'],
            title: "Individual and Society",
            arendtAppears: false,
            synthesis: {
                preamble: "Three defenders of the individual - with very different defenses.",
                exchanges: [
                    { speaker: 'locke', text: "Individuals have natural rights that society exists to protect. Government requires consent." },
                    { speaker: 'mill', text: "Individual liberty is the engine of progress. Diverse experiments in living benefit everyone." },
                    { speaker: 'nietzsche', text: "You both want to protect the individual FROM society. I want individuals who TRANSCEND it - who create new values!" }
                ],
                climax: "Protected, enabled, or liberated from society entirely?",
                synthesis: "Perhaps the individual needs all three: protection, space to experiment, and the courage to create."
            }
        },
        'trio_B_E_F': {
            philosophers: ['nietzsche', 'rousseau', 'voltaire'],
            title: "Against Civilization",
            arendtAppears: false,
            synthesis: {
                preamble: "Three critics of their own culture - attacking from opposite directions.",
                exchanges: [
                    { speaker: 'voltaire', text: "Civilization needs reform, not rejection! Crush superstition but keep progress." },
                    { speaker: 'rousseau', text: "Reform is not enough! Civilization itself corrupts. We must recover natural virtue." },
                    { speaker: 'nietzsche', text: "You both cling to 'virtue'! I say: beyond good and evil. Create new values, don't recover old ones." }
                ],
                climax: "Reform, return, or radical creation?",
                synthesis: "Perhaps civilization is like a fire - useful, dangerous, and impossible to simply extinguish."
            }
        },
        'trio_B_E_G': {
            philosophers: ['nietzsche', 'rousseau', 'mill'],
            title: "Happiness and Greatness",
            arendtAppears: false,
            synthesis: {
                preamble: "Is the goal of life happiness or something more demanding?",
                exchanges: [
                    { speaker: 'mill', text: "The greatest happiness for the greatest number - this is the foundation of ethics." },
                    { speaker: 'rousseau', text: "Natural man was happy in his simplicity. Your complex calculations miss the point." },
                    { speaker: 'nietzsche', text: "Happiness! The goal of English shopkeepers! What of greatness, tragedy, the heights and depths of existence?" }
                ],
                climax: "Calculated happiness, natural contentment, or sublime achievement?",
                synthesis: "Perhaps different souls need different aims - and forcing one path on all is the real tyranny."
            }
        },
        'trio_B_F_G': {
            philosophers: ['nietzsche', 'voltaire', 'mill'],
            title: "Free Spirits",
            arendtAppears: false,
            synthesis: {
                preamble: "Three advocates of intellectual freedom - with conflicting visions of what freedom means.",
                exchanges: [
                    { speaker: 'voltaire', text: "Freedom to think and speak! Crush superstition with wit and let reason reign." },
                    { speaker: 'mill', text: "Freedom to think, speak, AND live differently. No harm to others - otherwise, full liberty." },
                    { speaker: 'nietzsche', text: "Freedom FROM your 'reason' and 'harm principle'! The free spirit creates values, not follows rules." }
                ],
                climax: "Freedom of thought, freedom of action, freedom to create?",
                synthesis: "Perhaps these are stages: first freedom from superstition, then from interference, finally from all external standards."
            }
        },
        'trio_C_D_G': {
            philosophers: ['hobbes', 'locke', 'mill'],
            title: "The Liberal Tradition",
            arendtAppears: false,
            synthesis: {
                preamble: "From absolutism through natural rights to utilitarianism - the evolution of liberalism.",
                exchanges: [
                    { speaker: 'hobbes', text: "I taught that authority must be absolute - but I also taught that it exists for the people's benefit." },
                    { speaker: 'locke', text: "I took Thomas's insight further: government exists ONLY to protect natural rights. Beyond that, tyranny." },
                    { speaker: 'mill', text: "I refined John's vision: the harm principle. Maximum liberty, minimum interference, for the flourishing of all." }
                ],
                climax: "A tradition in dialogue with itself across centuries.",
                synthesis: "Perhaps liberalism advances not by rejecting the past but by learning from its excesses."
            }
        },
        'trio_C_E_F': {
            philosophers: ['hobbes', 'rousseau', 'voltaire'],
            title: "Fear, Nature, and Wit",
            arendtAppears: false,
            synthesis: {
                preamble: "Three very different temperaments face the human condition.",
                exchanges: [
                    { speaker: 'hobbes', text: "Fear is the foundation of wisdom. It drove us from chaos into commonwealth." },
                    { speaker: 'rousseau', text: "Fear is the fruit of civilization! Natural man knew no such terror - only simple needs and their satisfaction." },
                    { speaker: 'voltaire', text: "Fear? I laugh at it! Mock tyrants, ridicule superstition, and fear loses its power." }
                ],
                climax: "Accept fear, escape it, or laugh it away?",
                synthesis: "Perhaps each response has its place: fear keeps us prudent, nature reminds us of alternatives, wit keeps us sane."
            }
        },
        'trio_C_E_G': {
            philosophers: ['hobbes', 'rousseau', 'mill'],
            title: "Order, Nature, Freedom",
            arendtAppears: false,
            synthesis: {
                preamble: "Three fundamental orientations toward political life collide.",
                exchanges: [
                    { speaker: 'hobbes', text: "Order is the precondition of everything else. Without the sovereign, no rights, no nature, no freedom." },
                    { speaker: 'rousseau', text: "Order bought with chains is slavery! Better the freedom of nature than your comfortable prison." },
                    { speaker: 'mill', text: "Both of you go too far. We need order that ENABLES freedom, not order for its own sake nor freedom without stability." }
                ],
                climax: "Order first, freedom first, or the delicate balance?",
                synthesis: "Mill offers synthesis, but perhaps the tension itself is productive - order and freedom each checking the other."
            }
        },
        'trio_C_F_G': {
            philosophers: ['hobbes', 'voltaire', 'mill'],
            title: "Power and Progress",
            arendtAppears: false,
            synthesis: {
                preamble: "The authoritarian, the satirist, and the reformer debate the path forward.",
                exchanges: [
                    { speaker: 'hobbes', text: "Progress requires order! Without stable authority, there can be no arts, no sciences, no improvement." },
                    { speaker: 'voltaire', text: "Progress requires freedom to criticize! Mock the powerful, question everything, and humanity advances." },
                    { speaker: 'mill', text: "Progress requires both: stability enough for long-term thinking, freedom enough for experiments in living." }
                ],
                climax: "Order enables progress, criticism enables progress, balance enables progress.",
                synthesis: "Perhaps progress is not a straight line but a dialogue between stability and change."
            }
        }
    },

    // ========================================
    // FOUR-NOTE GRAND SYNTHESES (35 combinations)
    // Keys: quartet_A_B_C_D, etc. (sorted alphabetically)
    // ========================================
    fourNote: {
        'quartet_A_B_C_D': {
            philosophers: ['marx', 'nietzsche', 'hobbes', 'locke'],
            title: "The Faces of Power",
            arendtAppears: true,
            synthesis: {
                preamble: "Four philosophers who obsessed over power - and meant entirely different things by it.",
                movement1: {
                    theme: "What is Power?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Power is the present means to obtain some future apparent good - concentrated in the sovereign." },
                        { speaker: 'locke', text: "Power is delegated trust - held conditionally, revocable when abused." },
                        { speaker: 'marx', text: "Power is class domination - the ability to exploit labor, backed by state violence." },
                        { speaker: 'nietzsche', text: "Power is the will to overcome - not over others, but over oneself!" }
                    ]
                },
                arendtEntry: {
                    intro: "The cacophony summons a clarifying voice.",
                    text: "You all confuse power with violence! True power is the human ability to act in concert. It springs up when people act together, vanishes when they disperse. Violence is its opposite - what tyrants resort to when power fails."
                },
                finale: {
                    theme: "Synthesis",
                    text: "Arendt's distinction illuminates: Hobbes describes violence. Locke gestures toward power. Marx confuses them. Nietzsche transcends the question."
                },
                grandSynthesis: "Power is not a thing to be seized but a capacity to be cultivated - through speech, action, and appearing before others as who we are."
            }
        },
        'quartet_A_C_D_G': {
            philosophers: ['marx', 'hobbes', 'locke', 'mill'],
            title: "The State Question",
            arendtAppears: true,
            synthesis: {
                preamble: "Four thinkers, four visions of the state - its necessity, its limits, its future.",
                movement1: {
                    theme: "Why the State?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Without the state, war of all against all! The Leviathan is our salvation from ourselves." },
                        { speaker: 'locke', text: "The state protects our natural rights - life, liberty, property. Nothing more is needed, nothing more is justified." },
                        { speaker: 'mill', text: "The state prevents harm. Beyond that, it must leave individuals free to pursue their own good in their own way." },
                        { speaker: 'marx', text: "The state is the executive committee of the ruling class! It does not mediate - it dominates. And one day, it will wither away." }
                    ]
                },
                arendtEntry: {
                    intro: "A voice that has seen states fail and become monstrous interjects.",
                    text: "You argue about what the state should do - but have you asked what happens when it claims to do everything? Totalitarianism is not the absence of the state but its perfection. The question is not more or less state, but what spaces remain outside it."
                },
                finale: {
                    theme: "Synthesis",
                    text: "Protection, rights, harm prevention, class domination, totalitarian threat - the state wears many faces."
                },
                grandSynthesis: "Perhaps the question is not 'what is the state for?' but 'what must remain beyond its reach?'"
            }
        },
        'quartet_A_B_C_E': {
            philosophers: ['marx', 'nietzsche', 'hobbes', 'rousseau'],
            title: "The Radical Quartet",
            arendtAppears: true,
            synthesis: {
                preamble: "Four voices that shattered comfortable assumptions about human nature and society.",
                movement1: {
                    theme: "What Are We?",
                    exchanges: [
                        { speaker: 'hobbes', text: "We are wolves in sheep's clothing - civilization merely muzzles us." },
                        { speaker: 'rousseau', text: "We were lambs corrupted into wolves! The beast within is civilization's creation." },
                        { speaker: 'marx', text: "We are what production makes us! Neither wolves nor lambs but workers alienated from our nature." },
                        { speaker: 'nietzsche', text: "We are bridges, not destinations! The beast and the angel - both to be overcome!" }
                    ]
                },
                arendtEntry: {
                    intro: "A voice that has seen humanity at its worst and best speaks.",
                    text: "You ask what we ARE - but humans are not things with fixed natures. We are beings who act, who begin, who can always start something new. That capacity for beginning - for natality - is what totalitarianism tried to destroy, and what politics must protect."
                },
                finale: {
                    theme: "Synthesis",
                    text: "Wolves, lambs, workers, bridges - or something that can always become otherwise?"
                },
                grandSynthesis: "Human nature may be precisely this: the creature that cannot stop asking what it is - and can always answer differently."
            }
        },
        'quartet_C_D_E_F': {
            philosophers: ['hobbes', 'locke', 'rousseau', 'voltaire'],
            title: "The Enlightenment Quartet",
            arendtAppears: false,
            synthesis: {
                preamble: "Four voices of modernity's birth - who agreed on almost nothing except that the old world was dying.",
                movement1: {
                    theme: "On Reason",
                    exchanges: [
                        { speaker: 'voltaire', text: "Reason! The light that dispels superstition! Trust it utterly, gentlemen!" },
                        { speaker: 'rousseau', text: "Trust reason? Reason built the Bastille. Reason is a tool - it serves whatever master holds it." },
                        { speaker: 'hobbes', text: "Reason without enforcement is mere wind. Men can reason their way to any conclusion that serves their appetite." },
                        { speaker: 'locke', text: "Then you do not trust reason at all, Thomas - only fear. But I say: reason well-exercised leads to natural law." }
                    ]
                },
                movement2: {
                    theme: "On Progress",
                    exchanges: [
                        { speaker: 'voltaire', text: "We progress! Each generation knows more, suffers less!" },
                        { speaker: 'rousseau', text: "We REGRESS! Each generation knows more ways to be miserable!" },
                        { speaker: 'hobbes', text: "Progress, regress - words for the same motion. Human nature does not change." },
                        { speaker: 'locke', text: "Then why do you write, Thomas? Even you believe in some kind of improvement." }
                    ]
                },
                finale: {
                    theme: "Legacy",
                    text: "Four notes, four visions, one impossible chord. The Enlightenment argued with itself, and from that argument modernity was born."
                },
                grandSynthesis: "What unites them is not agreement but ambition: the belief that human beings could, through thought, remake their world."
            }
        },
        'quartet_D_E_F_G': {
            philosophers: ['locke', 'rousseau', 'voltaire', 'mill'],
            title: "Democratic Foundations",
            arendtAppears: true,
            synthesis: {
                preamble: "Four architects of democratic thought - whose blueprints often contradicted.",
                movement1: {
                    theme: "What Makes Democracy?",
                    exchanges: [
                        { speaker: 'locke', text: "Consent! Government derives just powers from the consent of the governed." },
                        { speaker: 'rousseau', text: "Not mere consent - the general will! True democracy is not counting heads but finding the common good." },
                        { speaker: 'voltaire', text: "Neither! Democracy requires enlightened citizens who can judge - and mock - their rulers." },
                        { speaker: 'mill', text: "All this, plus protection for the dissenter. Democracy without minority rights is tyranny by majority." }
                    ]
                },
                arendtEntry: {
                    intro: "A voice that has seen democracy succeed and fail adds depth.",
                    text: "You speak of consent, will, enlightenment, protection - but democracy lives in action, not structures. It is the capacity to found something new together, to make promises and keep them, to appear before each other as equals who differ."
                },
                finale: {
                    theme: "Synthesis",
                    text: "Consent, general will, enlightened judgment, minority protection, political action - democracy requires all of these, in tension."
                },
                grandSynthesis: "Democracy is not a destination but a practice - something done, not merely had."
            }
        },
        'quartet_A_D_F_G': {
            philosophers: ['marx', 'locke', 'voltaire', 'mill'],
            title: "Liberty vs. Equality",
            arendtAppears: true,
            synthesis: {
                preamble: "The great tension of modern politics: can we have both freedom and equality?",
                movement1: {
                    theme: "The Tension",
                    exchanges: [
                        { speaker: 'locke', text: "Liberty must come first! Equal in rights, not outcomes. Any attempt to equalize outcomes requires tyranny." },
                        { speaker: 'marx', text: "Your 'equal rights' protect unequal power! True equality: from each according to ability, to each according to need." },
                        { speaker: 'voltaire', text: "I care nothing for equality of condition - only equality before wit! Let the clever rise, let the fool be mocked." },
                        { speaker: 'mill', text: "Must we choose? Progressive taxation, universal education - liberty and equality can grow together." }
                    ]
                },
                arendtEntry: {
                    intro: "A voice that has thought deeply about political foundations speaks.",
                    text: "You pose a false choice. Equality is not sameness - it is the recognition that we are all capable of speech and action in the public realm. Liberty is not isolation - it is the freedom to appear before others as who we are. Both require, and enable, each other."
                },
                finale: {
                    theme: "Synthesis",
                    text: "Perhaps liberty and equality are not opposites but twins - each incomplete without the other."
                },
                grandSynthesis: "The question is not liberty OR equality, but what kind of liberty and equality make each other possible."
            }
        },
        'quartet_A_B_C_G': {
            philosophers: ['marx', 'nietzsche', 'hobbes', 'mill'],
            title: "Power's Shadows",
            arendtAppears: true,
            synthesis: {
                preamble: "When the extreme visions of power gather, their shadows merge into something darker.",
                movement1: {
                    theme: "Power Unbound",
                    exchanges: [
                        { speaker: 'hobbes', text: "Without absolute sovereign power, there is only chaos. Better the Leviathan than the war of all." },
                        { speaker: 'marx', text: "But your Leviathan serves only the ruling class! Replace it with the dictatorship of the proletariat - then power withers." },
                        { speaker: 'nietzsche', text: "Neither your bourgeois state nor your worker's revolution! The will to power transcends your political toys." },
                        { speaker: 'mill', text: "You all terrify me. Absolute power - in any hands - threatens the individual. The only legitimate power is limited power." }
                    ]
                },
                arendtEntry: {
                    intro: "A witness to power's worst abuses speaks.",
                    text: "I have seen where unlimited power leads - in the camps, in the purges, in the midnight knock. Power without limit becomes terror. And terror does not rule - it destroys the capacity for rule itself, leaving only violence."
                },
                finale: {
                    theme: "Synthesis",
                    text: "Four visions of power - three that claimed necessity, one that warned against them all."
                },
                grandSynthesis: "The shadow of totalitarianism falls across every theory that imagines power can solve all problems."
            }
        },
        'quartet_A_D_E_G': {
            philosophers: ['locke', 'rousseau', 'mill', 'marx'],
            title: "The Equality Dilemma",
            arendtAppears: false,
            synthesis: {
                preamble: "Four thinkers who championed equality - and meant radically different things.",
                movement1: {
                    theme: "Equal in What?",
                    exchanges: [
                        { speaker: 'locke', text: "Equal in natural rights - life, liberty, property. Not equal in outcomes!" },
                        { speaker: 'rousseau', text: "Equal in our original condition - before property introduced inequality!" },
                        { speaker: 'mill', text: "Equal in opportunity, equal before the law, equal in voice." },
                        { speaker: 'marx', text: "None of this is equality! True equality: from each according to ability, to each according to need!" }
                    ]
                },
                movement2: {
                    theme: "The Price of Equality",
                    exchanges: [
                        { speaker: 'locke', text: "Forced equality of outcomes requires tyranny over the productive." },
                        { speaker: 'marx', text: "Your 'freedom' is the freedom of the strong to exploit the weak!" },
                        { speaker: 'mill', text: "Must we choose? Can't progressive measures preserve liberty while reducing inequality?" },
                        { speaker: 'rousseau', text: "You're all rearranging deck chairs. The ship of civilization was sinking when it launched." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "The four-note chord refuses resolution. Equality of what? For whom? At what cost?"
                },
                grandSynthesis: "Perhaps equality is not a destination but a direction - a star to navigate by, never reached but always orienting."
            }
        },
        'quartet_A_B_C_F': {
            philosophers: ['marx', 'nietzsche', 'hobbes', 'voltaire'],
            title: "Power, Will, and Wit",
            arendtAppears: false,
            synthesis: {
                preamble: "The absolutist, the revolutionary, the prophet, and the satirist debate the foundations of authority.",
                movement1: {
                    theme: "The Nature of Authority",
                    exchanges: [
                        { speaker: 'hobbes', text: "Authority must be absolute and undivided. The sovereign's word is law." },
                        { speaker: 'voltaire', text: "And when the sovereign is a fool? Better to mock authority than to worship it blindly." },
                        { speaker: 'marx', text: "Your sovereign serves capital, Thomas. Your mockery changes nothing, Voltaire." },
                        { speaker: 'nietzsche', text: "You all cling to authority - political, economic, or rational. The Overman creates his own values!" }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Authority defended, mocked, unmasked, and transcended - four responses to the same human need."
                },
                grandSynthesis: "Perhaps authority is inevitable, and the question is only whether we bow, laugh, resist, or rise above."
            }
        },
        'quartet_A_B_D_E': {
            philosophers: ['marx', 'nietzsche', 'locke', 'rousseau'],
            title: "Human Nature Disputed",
            arendtAppears: false,
            synthesis: {
                preamble: "Four radically different visions of what human beings fundamentally are.",
                movement1: {
                    theme: "What Are We?",
                    exchanges: [
                        { speaker: 'locke', text: "Rational beings capable of discovering natural law. Reason defines us." },
                        { speaker: 'rousseau', text: "Naturally good beings corrupted by society. Innocence defines us - before we lost it." },
                        { speaker: 'marx', text: "Productive beings defined by our labor. Economic relations shape everything." },
                        { speaker: 'nietzsche', text: "Beings capable of self-overcoming! We are bridges to something greater." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Rational, innocent, productive, or transcendent - perhaps we are all of these in different moments."
                },
                grandSynthesis: "Human nature may be precisely its plasticity - we become what we believe we are."
            }
        },
        'quartet_A_B_D_F': {
            philosophers: ['marx', 'nietzsche', 'locke', 'voltaire'],
            title: "Against the Old Order",
            arendtAppears: false,
            synthesis: {
                preamble: "Four revolutionaries of thought - who would rebuild the world on different foundations.",
                movement1: {
                    theme: "What Must Be Destroyed?",
                    exchanges: [
                        { speaker: 'voltaire', text: "Superstition and religious tyranny! Ecrasez l'infame!" },
                        { speaker: 'locke', text: "Arbitrary power and divine right! Government requires consent." },
                        { speaker: 'marx', text: "The entire economic system! Capital exploits labor." },
                        { speaker: 'nietzsche', text: "All slave morality! Including your 'reason' and 'rights' and 'equality'!" }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Each saw different chains. Perhaps they were all right - and all incomplete."
                },
                grandSynthesis: "Revolution succeeds when it destroys what was rotten. It fails when it destroys what was sound."
            }
        },
        'quartet_A_B_D_G': {
            philosophers: ['marx', 'nietzsche', 'locke', 'mill'],
            title: "The Individual Question",
            arendtAppears: false,
            synthesis: {
                preamble: "Four visions of the individual - protected, transcended, or dissolved in collective.",
                movement1: {
                    theme: "What Is the Individual?",
                    exchanges: [
                        { speaker: 'locke', text: "A bearer of natural rights that no power may justly violate." },
                        { speaker: 'mill', text: "An experiment in living whose liberty benefits all humanity." },
                        { speaker: 'nietzsche', text: "A potential for greatness - or a member of the herd, depending on will." },
                        { speaker: 'marx', text: "A fiction of bourgeois ideology! We are fundamentally social beings." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Protected, celebrated, challenged, or denied - the individual remains the great question of modern thought."
                },
                grandSynthesis: "Perhaps the individual is real but not fundamental - a creation of society that can reshape society in turn."
            }
        },
        'quartet_A_B_E_F': {
            philosophers: ['marx', 'nietzsche', 'rousseau', 'voltaire'],
            title: "Civilization on Trial",
            arendtAppears: false,
            synthesis: {
                preamble: "Four critics of civilization - with incompatible verdicts.",
                movement1: {
                    theme: "The Case Against",
                    exchanges: [
                        { speaker: 'voltaire', text: "Civilization is progress marred by superstition. Purify it with reason!" },
                        { speaker: 'rousseau', text: "Civilization is corruption wearing a pretty mask. Return to nature!" },
                        { speaker: 'marx', text: "Civilization is class oppression justified by ideology. Transform its base!" },
                        { speaker: 'nietzsche', text: "Civilization is the revenge of the weak against the strong. Transcend it!" }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Four diagnoses, four prescriptions - purify, return, transform, transcend."
                },
                grandSynthesis: "Perhaps civilization contains all these diseases - and all their cures as well."
            }
        },
        'quartet_A_B_E_G': {
            philosophers: ['marx', 'nietzsche', 'rousseau', 'mill'],
            title: "Happiness and History",
            arendtAppears: false,
            synthesis: {
                preamble: "Is history progress toward happiness, or something else entirely?",
                movement1: {
                    theme: "What Is Progress?",
                    exchanges: [
                        { speaker: 'mill', text: "Progress is increasing happiness for increasing numbers. Utility is the measure." },
                        { speaker: 'rousseau', text: "Your 'progress' is regress! Natural man was happier than any philosophe." },
                        { speaker: 'marx', text: "History progresses through class struggle toward communist society - then true happiness." },
                        { speaker: 'nietzsche', text: "Happiness is the goal of the last man! History should produce greatness, not comfort." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Happiness measured, happiness lost, happiness promised, happiness scorned."
                },
                grandSynthesis: "Perhaps different souls need different destinations - and forcing one path is the real tragedy."
            }
        },
        'quartet_A_B_F_G': {
            philosophers: ['marx', 'nietzsche', 'voltaire', 'mill'],
            title: "Freedom's Voices",
            arendtAppears: false,
            synthesis: {
                preamble: "Four champions of freedom - with irreconcilable definitions.",
                movement1: {
                    theme: "What Is Freedom?",
                    exchanges: [
                        { speaker: 'voltaire', text: "Freedom to think, speak, and mock! Let reason destroy superstition." },
                        { speaker: 'mill', text: "Freedom to live as one chooses, harming no others. Experiments in living!" },
                        { speaker: 'marx', text: "Freedom from exploitation! Your abstract liberty means nothing to the starving." },
                        { speaker: 'nietzsche', text: "Freedom to create values! Your 'freedom' is just permission to be mediocre." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Freedom of thought, freedom of action, freedom from want, freedom to create."
                },
                grandSynthesis: "Perhaps complete freedom requires all four - and they support rather than contradict each other."
            }
        },
        'quartet_A_C_D_E': {
            philosophers: ['marx', 'hobbes', 'locke', 'rousseau'],
            title: "The Social Contract Wars",
            arendtAppears: true,
            synthesis: {
                preamble: "Three architects of social contract theory meet their most radical critic.",
                movement1: {
                    theme: "Why Government?",
                    exchanges: [
                        { speaker: 'hobbes', text: "To escape the war of all against all! Without sovereign power, chaos!" },
                        { speaker: 'locke', text: "To protect our natural rights! Government is a trust, revocable if violated." },
                        { speaker: 'rousseau', text: "To realize the general will! True freedom through collective self-rule." },
                        { speaker: 'marx', text: "Government is class rule masquerading as social contract! The state serves capital." }
                    ]
                },
                arendtEntry: {
                    intro: "A voice that has seen contracts broken speaks.",
                    text: "You argue about why government exists. But I have seen governments do the unthinkable. The question is not 'why government?' but 'what spaces must remain beyond its reach?'"
                },
                finale: {
                    theme: "Synthesis",
                    text: "Protection, rights, general will, or class rule - the social contract wears many faces."
                },
                grandSynthesis: "Perhaps every social contract contains both liberation and potential tyranny."
            }
        },
        'quartet_A_C_D_F': {
            philosophers: ['marx', 'hobbes', 'locke', 'voltaire'],
            title: "Foundations of Modernity",
            arendtAppears: false,
            synthesis: {
                preamble: "Four thinkers who shaped the modern world - often by disagreeing with each other.",
                movement1: {
                    theme: "What Made Us Modern?",
                    exchanges: [
                        { speaker: 'hobbes', text: "The recognition that order must be constructed, not assumed. We made the state." },
                        { speaker: 'locke', text: "The discovery of natural rights that limit power. We made constitutionalism." },
                        { speaker: 'voltaire', text: "The courage to question everything. We made the Enlightenment." },
                        { speaker: 'marx', text: "The rise of capitalism - and its contradictions. We made history conscious of itself." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "State-building, rights, critique, and economic analysis - the pillars of modern thought."
                },
                grandSynthesis: "Modernity is not one thing but a conversation - still ongoing, still unresolved."
            }
        },
        'quartet_A_C_E_F': {
            philosophers: ['marx', 'hobbes', 'rousseau', 'voltaire'],
            title: "Order and Its Enemies",
            arendtAppears: false,
            synthesis: {
                preamble: "The defender of order meets three who challenged it - from different directions.",
                movement1: {
                    theme: "Is Order Good?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Order is the precondition of everything! Without the sovereign, only chaos." },
                        { speaker: 'voltaire', text: "Order that crushes thought is not worth having. Mock tyrants, question everything!" },
                        { speaker: 'rousseau', text: "Your 'order' is chains! Natural freedom was lost when we submitted to states." },
                        { speaker: 'marx', text: "Your order is class domination! It will be swept away by revolution." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Order defended against wit, nostalgia, and revolution - and perhaps strengthened by the attack."
                },
                grandSynthesis: "Perhaps order survives only by incorporating its critics - or by crushing them."
            }
        },
        'quartet_A_C_E_G': {
            philosophers: ['marx', 'hobbes', 'rousseau', 'mill'],
            title: "Society and the Individual",
            arendtAppears: false,
            synthesis: {
                preamble: "What is the relationship between the individual and the collective?",
                movement1: {
                    theme: "Individual or Society First?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Society creates individuals! Outside the commonwealth, we are merely beasts." },
                        { speaker: 'rousseau', text: "Individuals create society - and are corrupted by their creation." },
                        { speaker: 'mill', text: "Society serves individuals. Its purpose is human flourishing." },
                        { speaker: 'marx', text: "Individuals are social beings. There is no 'individual' outside social relations." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Society creates, corrupts, serves, and constitutes individuals - all at once."
                },
                grandSynthesis: "Perhaps individual and society are not opposed but mutually constituting."
            }
        },
        'quartet_A_C_F_G': {
            philosophers: ['marx', 'hobbes', 'voltaire', 'mill'],
            title: "Power and Progress",
            arendtAppears: false,
            synthesis: {
                preamble: "Does progress require power, or freedom from power?",
                movement1: {
                    theme: "How Does Progress Happen?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Progress requires order! Only stable sovereignty allows arts and sciences to flourish." },
                        { speaker: 'voltaire', text: "Progress requires freedom to criticize! Question everything, mock folly!" },
                        { speaker: 'mill', text: "Progress requires experiments in living. Diversity of thought and practice." },
                        { speaker: 'marx', text: "Progress requires changing the economic base. Everything else follows." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Order, criticism, experimentation, transformation - four engines of progress."
                },
                grandSynthesis: "Perhaps progress needs all four in different proportions at different times."
            }
        },
        'quartet_A_D_E_F': {
            philosophers: ['marx', 'locke', 'rousseau', 'voltaire'],
            title: "The Enlightenment and Its Heirs",
            arendtAppears: false,
            synthesis: {
                preamble: "Three Enlightenment figures and the revolutionary who both completed and challenged them.",
                movement1: {
                    theme: "What Did the Enlightenment Achieve?",
                    exchanges: [
                        { speaker: 'voltaire', text: "We demolished superstition and established reason! A new age began." },
                        { speaker: 'locke', text: "We established natural rights and limited government. Freedom from arbitrary power!" },
                        { speaker: 'rousseau', text: "We diagnosed civilization's disease - even if we couldn't cure it." },
                        { speaker: 'marx', text: "You freed the bourgeoisie. I will free humanity - by completing your unfinished revolution." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "The Enlightenment ended tyranny, established rights, diagnosed modernity, and inspired revolution."
                },
                grandSynthesis: "Every enlightenment casts new shadows - and creates new questions it cannot answer."
            }
        },
        'quartet_A_E_F_G': {
            philosophers: ['marx', 'rousseau', 'voltaire', 'mill'],
            title: "Dreams of a Better World",
            arendtAppears: false,
            synthesis: {
                preamble: "Four visions of how the world could be improved - each confident, each different.",
                movement1: {
                    theme: "What Would Make the World Better?",
                    exchanges: [
                        { speaker: 'voltaire', text: "Crush superstition! Let reason and tolerance prevail everywhere." },
                        { speaker: 'rousseau', text: "Return to simpler ways! Strip away the corruptions of civilization." },
                        { speaker: 'mill', text: "Maximize liberty! Let individuals flourish in their own ways." },
                        { speaker: 'marx', text: "Transform economic relations! End exploitation and alienation." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Reason, simplicity, liberty, equality - four dreams that may or may not be compatible."
                },
                grandSynthesis: "Perhaps the better world requires elements of all four - carefully balanced."
            }
        },
        'quartet_B_C_D_E': {
            philosophers: ['nietzsche', 'hobbes', 'locke', 'rousseau'],
            title: "Human Nature: Four Portraits",
            arendtAppears: false,
            synthesis: {
                preamble: "What are human beings really like? Four radically different answers.",
                movement1: {
                    theme: "The Human Condition",
                    exchanges: [
                        { speaker: 'hobbes', text: "Competitive, fearful, glory-seeking. Without restraint, we destroy each other." },
                        { speaker: 'locke', text: "Rational, capable of recognizing natural law. We can live in peace through reason." },
                        { speaker: 'rousseau', text: "Naturally good, corrupted by society. The savage was content; we are miserable." },
                        { speaker: 'nietzsche', text: "You all describe the herd! Some humans can overcome - can create new values." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Fearful beasts, rational agents, corrupted innocents, potential Overmen - perhaps all at once."
                },
                grandSynthesis: "Human nature may be precisely its openness - we become what we believe ourselves to be."
            }
        },
        'quartet_B_C_D_F': {
            philosophers: ['nietzsche', 'hobbes', 'locke', 'voltaire'],
            title: "Reason on Trial",
            arendtAppears: false,
            synthesis: {
                preamble: "Three defenders of reason meet their greatest critic.",
                movement1: {
                    theme: "Can Reason Guide Us?",
                    exchanges: [
                        { speaker: 'locke', text: "Reason reveals natural law. It is the candle God set up in us." },
                        { speaker: 'voltaire', text: "Reason demolishes superstition! It is our greatest weapon." },
                        { speaker: 'hobbes', text: "Reason requires enforcement. Without power, it's mere wind." },
                        { speaker: 'nietzsche', text: "Your Reason is another idol! I philosophize with a hammer - and your temples crumble." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Reason divine, reason militant, reason requiring force, reason demolished."
                },
                grandSynthesis: "Perhaps reason is a tool, not a master - useful but not ultimate."
            }
        },
        'quartet_B_C_D_G': {
            philosophers: ['nietzsche', 'hobbes', 'locke', 'mill'],
            title: "The Individual and Power",
            arendtAppears: false,
            synthesis: {
                preamble: "How should power and individuals relate? Four very different answers.",
                movement1: {
                    theme: "Individual vs. Power",
                    exchanges: [
                        { speaker: 'hobbes', text: "Individuals surrender power to the sovereign for protection. That is the deal." },
                        { speaker: 'locke', text: "Individuals retain natural rights. Power exists only to protect them." },
                        { speaker: 'mill', text: "Power must leave individuals free to live as they choose, harming none." },
                        { speaker: 'nietzsche', text: "Power is for those strong enough to seize it! Rights are consolation prizes for the weak." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Surrendered, retained, protected, seized - four relationships between individual and power."
                },
                grandSynthesis: "Perhaps the question is not whether to limit power, but for whom and how."
            }
        },
        'quartet_B_C_E_F': {
            philosophers: ['nietzsche', 'hobbes', 'rousseau', 'voltaire'],
            title: "Civilization: Pro and Con",
            arendtAppears: false,
            synthesis: {
                preamble: "Four judgments on civilization - none entirely favorable.",
                movement1: {
                    theme: "Is Civilization Worth It?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Civilization saves us from chaos! Without it, life is nasty, brutish, short." },
                        { speaker: 'voltaire', text: "Civilization has promise, marred by superstition. Purify it with reason!" },
                        { speaker: 'rousseau', text: "Civilization corrupts! We traded natural freedom for gilded chains." },
                        { speaker: 'nietzsche', text: "Civilization domesticates! It breeds tame animals where there should be wild creators." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Civilization: necessity, project, corruption, or cage? Perhaps all at once."
                },
                grandSynthesis: "We cannot go back to nature - but we need not accept civilization as it is."
            }
        },
        'quartet_B_C_E_G': {
            philosophers: ['nietzsche', 'hobbes', 'rousseau', 'mill'],
            title: "Order, Nature, Freedom, Happiness",
            arendtAppears: false,
            synthesis: {
                preamble: "Four ultimate values in conflict - or perhaps in conversation.",
                movement1: {
                    theme: "What Matters Most?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Order! Without it, no rights, no freedom, no happiness - only chaos." },
                        { speaker: 'rousseau', text: "Nature! We were happy before civilization poisoned us with comparison and vanity." },
                        { speaker: 'mill', text: "Freedom! The right to pursue happiness in our own way, harming no others." },
                        { speaker: 'nietzsche', text: "Greatness! What do I care for your happiness? I want excellence, tragedy, heights!" }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Order, nature, freedom, greatness - perhaps we need all, in different proportions."
                },
                grandSynthesis: "The good life may require elements each philosopher feared to include."
            }
        },
        'quartet_B_C_F_G': {
            philosophers: ['nietzsche', 'hobbes', 'voltaire', 'mill'],
            title: "Authority and Its Critics",
            arendtAppears: false,
            synthesis: {
                preamble: "The defender of absolute authority meets three very different critics.",
                movement1: {
                    theme: "Is Authority Necessary?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Absolute authority is the only alternative to absolute chaos!" },
                        { speaker: 'voltaire', text: "Authority that cannot withstand mockery deserves none. Let us laugh!" },
                        { speaker: 'mill', text: "Limited authority only - enough to prevent harm, no more." },
                        { speaker: 'nietzsche', text: "The strong need no authority over them. Only the herd requires shepherds." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Authority defended, mocked, limited, and transcended - the eternal debate."
                },
                grandSynthesis: "Perhaps different people need different relationships to authority."
            }
        },
        'quartet_B_D_E_F': {
            philosophers: ['nietzsche', 'locke', 'rousseau', 'voltaire'],
            title: "The Self and Its Masks",
            arendtAppears: false,
            synthesis: {
                preamble: "Four views on authenticity - whether the 'true self' exists and how to find it.",
                movement1: {
                    theme: "Who Are We Really?",
                    exchanges: [
                        { speaker: 'locke', text: "We are continuous consciousness - memory and reason define the self." },
                        { speaker: 'rousseau', text: "The true self lies beneath social masks. Strip away artifice and find nature." },
                        { speaker: 'voltaire', text: "The self is what it does and says. Judge by actions, not hidden essences." },
                        { speaker: 'nietzsche', text: "There is no 'true self' to find - only one to CREATE. Become who you are!" }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Remembered, uncovered, performed, created - the self wears many masks, including 'authenticity.'"
                },
                grandSynthesis: "Perhaps the question 'who am I really?' is less important than 'who will I become?'"
            }
        },
        'quartet_B_D_E_G': {
            philosophers: ['nietzsche', 'locke', 'rousseau', 'mill'],
            title: "Freedom: Four Dimensions",
            arendtAppears: false,
            synthesis: {
                preamble: "Four visions of what it means to be free.",
                movement1: {
                    theme: "What Is Freedom?",
                    exchanges: [
                        { speaker: 'locke', text: "Freedom is security in natural rights - life, liberty, property protected by law." },
                        { speaker: 'rousseau', text: "Freedom is obedience to laws we give ourselves - the general will liberates." },
                        { speaker: 'mill', text: "Freedom is space to live as we choose, experiment, and grow - the harm principle." },
                        { speaker: 'nietzsche', text: "Freedom is self-mastery and value-creation. External liberty means nothing without inner power." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Security, self-legislation, non-interference, self-creation - four freedoms, four projects."
                },
                grandSynthesis: "Perhaps complete freedom requires all four dimensions working together."
            }
        },
        'quartet_B_D_F_G': {
            philosophers: ['nietzsche', 'locke', 'voltaire', 'mill'],
            title: "The Liberal Tradition and Its Critic",
            arendtAppears: false,
            synthesis: {
                preamble: "Three architects of liberalism meet their great antagonist.",
                movement1: {
                    theme: "Is Liberalism Enough?",
                    exchanges: [
                        { speaker: 'locke', text: "Natural rights, limited government, consent - the foundation of free society." },
                        { speaker: 'voltaire', text: "Free thought, tolerance, critique of authority - the engine of progress." },
                        { speaker: 'mill', text: "Individual liberty, the harm principle, experiments in living - human flourishing." },
                        { speaker: 'nietzsche', text: "Your liberalism produces the last man - comfortable, mediocre, incapable of greatness!" }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Liberalism defended on three fronts, attacked on one - but perhaps strengthened by the challenge."
                },
                grandSynthesis: "Perhaps liberalism needs its critics to avoid the comfortable mediocrity Nietzsche fears."
            }
        },
        'quartet_B_E_F_G': {
            philosophers: ['nietzsche', 'rousseau', 'voltaire', 'mill'],
            title: "Culture and Critique",
            arendtAppears: false,
            synthesis: {
                preamble: "Four cultural critics - each dissatisfied with their world in different ways.",
                movement1: {
                    theme: "What's Wrong With Us?",
                    exchanges: [
                        { speaker: 'voltaire', text: "Superstition and intolerance! We cling to absurd beliefs and persecute those who question." },
                        { speaker: 'rousseau', text: "Inauthenticity and inequality! We perform for each other instead of living truly." },
                        { speaker: 'mill', text: "Conformity and tyranny of majority! We crush eccentricity and punish difference." },
                        { speaker: 'nietzsche', text: "Weakness and ressentiment! We call our failures virtues and drag down the exceptional." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Superstitious, inauthentic, conformist, resentful - four diagnoses of cultural disease."
                },
                grandSynthesis: "Perhaps all four diseases are symptoms of the same underlying condition."
            }
        },
        'quartet_C_D_E_G': {
            philosophers: ['hobbes', 'locke', 'rousseau', 'mill'],
            title: "The Social Contract Evolved",
            arendtAppears: false,
            synthesis: {
                preamble: "The social contract tradition from its origins through its refinement.",
                movement1: {
                    theme: "Why Do We Live Together?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Fear drives us together. Without the sovereign, life is war." },
                        { speaker: 'locke', text: "Reason brings us together. We recognize mutual advantage in cooperation." },
                        { speaker: 'rousseau', text: "Corruption brought us together - and chains us still." },
                        { speaker: 'mill', text: "We live together to flourish - society enables what isolation prevents." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Fear, reason, corruption, flourishing - four stories about the same arrangement."
                },
                grandSynthesis: "Perhaps society is all of these - our protection, our opportunity, our prison, and our garden."
            }
        },
        'quartet_C_D_F_G': {
            philosophers: ['hobbes', 'locke', 'voltaire', 'mill'],
            title: "The Making of the Modern State",
            arendtAppears: false,
            synthesis: {
                preamble: "Four thinkers who shaped how we think about government.",
                movement1: {
                    theme: "What Should Government Do?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Maintain order! Everything else depends on security from violence." },
                        { speaker: 'locke', text: "Protect rights! Life, liberty, property - nothing more, nothing less." },
                        { speaker: 'voltaire', text: "Enable progress! Support reason, crush superstition, tolerate difference." },
                        { speaker: 'mill', text: "Maximize liberty! Prevent harm, then leave individuals alone to flourish." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Order, rights, progress, liberty - the modern state promises all four."
                },
                grandSynthesis: "The question is whether any state can deliver all four - and what happens when they conflict."
            }
        },
        'quartet_C_E_F_G': {
            philosophers: ['hobbes', 'rousseau', 'voltaire', 'mill'],
            title: "Security, Nature, Reason, Freedom",
            arendtAppears: false,
            synthesis: {
                preamble: "Four fundamental values - each defended as primary, each challenged by the others.",
                movement1: {
                    theme: "What Comes First?",
                    exchanges: [
                        { speaker: 'hobbes', text: "Security first! Without it, no nature, reason, or freedom survives." },
                        { speaker: 'rousseau', text: "Nature first! Your 'security' is a cage; reason and freedom corrupt us." },
                        { speaker: 'voltaire', text: "Reason first! It demolishes superstition and shows the way to all else." },
                        { speaker: 'mill', text: "Freedom first! Security, nature, and reason serve human flourishing, not vice versa." }
                    ]
                },
                finale: {
                    theme: "Synthesis",
                    text: "Security, nature, reason, freedom - each claims priority, each depends on the others."
                },
                grandSynthesis: "Perhaps the question is not 'which first?' but 'how together?'"
            }
        }
    },

    // ========================================
    // HELPER FUNCTIONS
    // ========================================

    /**
     * Get content for a given key combination
     */
    getContent(noteLetters) {
        const sorted = [...noteLetters].sort();
        const count = sorted.length;

        if (count === 1) {
            return this.singleNotes;
        } else if (count === 2) {
            const key = 'duo_' + sorted.join('_');
            return this.twoNote[key] || null;
        } else if (count === 3) {
            const key = 'trio_' + sorted.join('_');
            return this.threeNote[key] || null;
        } else if (count === 4) {
            const key = 'quartet_' + sorted.join('_');
            return this.fourNote[key] || null;
        }
        return null;
    },

    /**
     * Check if Arendt appears for a given combination
     */
    checkArendtAppearance(noteLetters) {
        const sorted = [...noteLetters].sort();
        const key = sorted.join('_');

        if (sorted.length === 3 && GameData.arendtTriggers.threeNote.includes(key)) {
            return true;
        }
        if (sorted.length === 4 && GameData.arendtTriggers.fourNote.includes(key)) {
            return true;
        }
        return false;
    }
};
