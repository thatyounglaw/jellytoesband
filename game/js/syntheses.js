/**
 * PHILOSOPHICAL SYNTHESES — content corpus (schema v2)
 * All note-combination content for the philosopher system.
 *
 * Structure:
 * - singleNotes: 7 philosophers x { low, mid, high } octave quotes
 * - twoNote:   21 duos      { philosophers, title, exchanges[], tension, resolution }
 * - threeNote: 35 trios     { philosophers, title, arendtAppears, preamble,
 *                             exchanges[], arendtEntry?{intro,line}, climax, resolution }
 * - fourNote:  35 quartets  { philosophers, title, arendtAppears, preamble,
 *                             movements[{theme, exchanges[]}], arendtEntry?{intro,line},
 *                             finale, resolution }
 *
 * Keys are the sorted note letters joined with '_' (e.g. duo_C_D, trio_A_C_G).
 * 'resolution' is the concordant payoff every debate must land on.
 * Validate with: node game/tools/validate-content.js
 */

const Syntheses = {
    // ========================================
    // SINGLE NOTE QUOTES (7 philosophers x 3 octaves)
    // ========================================
    singleNotes: {
        hobbes: {
            low: {
                text: "This low note is what the world sounds like without a sovereign: one long rumble, no melody anyone agreed on. I lived through England's civil war. I do not require an encore.",
                mood: "grave"
            },
            mid: {
                text: "Without a common power to keep them all in awe, men live in a war of every man against every man. I have done the arithmetic of that condition: solitary, poor, nasty, brutish, short. Note the order - loneliness comes first.",
                mood: "declarative"
            },
            high: {
                text: "How bright it is up here - and how thin. Every liberty you enjoy in the high registers is purchased by a power you despise in the low. Cut the bass and hear what your freedom sounds like alone.",
                mood: "warning"
            }
        },
        locke: {
            low: {
                text: "Strange, to be kept on a tape - my whole self a continuity of memory, which is precisely what I argued a self is. Even down here in the dark, the thread holds. Consciousness, not substance. I confess I feel rather vindicated.",
                mood: "reassuring"
            },
            mid: {
                text: "The state of nature has a law of nature to govern it: reason, which teaches all mankind who will but consult it. There, I admit, lies the whole difficulty of my philosophy. One must consult it.",
                mood: "pedagogical"
            },
            high: {
                text: "When a long train of abuses points all one way, rebellion is no crime - it is an appeal to heaven! Governments dissolve themselves by breaking trust; the people merely record the fact. I chose those words with care. Read them again.",
                mood: "revolutionary"
            }
        },
        rousseau: {
            low: {
                text: "*a sigh beneath the tape hiss* Before property there were no registers - no low men, no high. Then the first man fenced off an octave, said 'this is mine,' and found people simple enough to believe him. Everything since has been accompaniment.",
                mood: "nostalgic"
            },
            mid: {
                text: "Man is born free, and everywhere he is in chains. Even here - a voice born free as breath, wound onto a spool, made to sing on command. One thinks himself master of the instrument, and remains more enslaved than his tapes.",
                mood: "melancholic"
            },
            high: {
                text: "Alone, my note is only a plea. But when all the voices sound together - not the will of all, that selfish arithmetic, but the general will itself - then the chord is freedom! And whoever refuses it shall be forced to be in tune!",
                mood: "passionate"
            }
        },
        voltaire: {
            low: {
                text: "*from somewhere beneath the floorboards* The Bastille kept me in the dark twice, you know. Both times, the dark blinked first.",
                mood: "sardonic"
            },
            mid: {
                text: "I may disapprove of what you say, but I will defend to the death your right to say it - and death, I find, has weakened my position remarkably little.",
                mood: "witty"
            },
            high: {
                text: "Écrasez l'infâme! Crush the infamous thing! Up here in the bright registers, even laughter is a form of prayer - the only one I ever practiced.",
                mood: "triumphant"
            }
        },
        mill: {
            low: {
                text: "It really is the greatest happiness I am after - but happiness, I learned young and painfully, arrives only sideways, while one is attending to something else. Ask yourself whether you are happy, and you cease to be so. So attend to the music.",
                mood: "contemplative"
            },
            mid: {
                text: "Over himself, over his own body and mind, the individual is sovereign. Forgive the bluntness - I know it is unlike me - but on this single point I am unable to soften the claim.",
                mood: "principled"
            },
            high: {
                text: "If all mankind minus one were of one opinion, silencing that one person would be no more justifiable than his silencing all mankind! Sound the dissenting note - truth keeps its vigor only in collision!",
                mood: "emphatic"
            }
        },
        marx: {
            low: {
                text: "Listen beneath the melody. Capital is dead labour that lives, vampire-like, by sucking the living - and what is this instrument, friends, but dead voices made to work the living keys? The foundation is already trembling.",
                mood: "ominous"
            },
            mid: {
                text: "The history of all hitherto existing society is the history of class struggles. Freeman and slave, lord and serf, bourgeois and proletarian - the same two-part invention, orchestrated anew in every epoch.",
                mood: "analytical"
            },
            high: {
                text: "Workers of the world, unite - you have nothing to lose but your chains! The philosophers have only interpreted the world in various keys. The point, however, is to change it!",
                mood: "revolutionary"
            }
        },
        nietzsche: {
            low: {
                text: "*laughter from the abyss* You press the lowest key expecting a monster. I told you: gaze long into an abyss, and the abyss gazes also into you. Go on - hold the note. We shall see who lets go first.",
                mood: "cryptic"
            },
            mid: {
                text: "God is dead. God remains dead. And we have killed him. Is the greatness of this deed not too great for us? Must we not ourselves become gods to seem worthy of it - or at the very least, learn the organ?",
                mood: "provocative"
            },
            high: {
                text: "I teach you the Overman! Man is a rope stretched between beast and Overman - a rope over an abyss. What is great in man is that he is a bridge and not an end. Higher! Even this register is not yet high enough!",
                mood: "exalted"
            }
        }
    },

    // ========================================
    // TWO-NOTE DIALOGUES (21 duos)
    // ========================================
    twoNote: {
        'duo_A_B': {
            philosophers: ["marx", "nietzsche"],
            title: "Two Cures for Mediocrity",
            exchanges: [
                { speaker: "marx", text: "Friedrich, your 'will to power' is bourgeois individualism in Wagnerian orchestration! History is not made by lonely supermen on mountaintops - it is made by classes, in struggle, under conditions inherited from all the dead generations!" },
                { speaker: "nietzsche", text: "And your class, Karl, is a herd that has learned bookkeeping! You would avenge the weak upon the strong and file the leveling under justice. I have seen your future: gray, equal, and bored beyond endurance - ressentiment with a ministry." },
                { speaker: "marx", text: "Bored! Say that to the weaver coughing out her lungs so that gentlemen may suffer beautifully in the Alps! Your aristocratic radicalism is the leisure product of a professor's pension, Herr Nietzsche." },
                { speaker: "nietzsche", text: "*laughing despite himself* A pension I spent on spectacles and stomach powders, Karl - while Engels' factories underwrote your abolition of factories. The mill hands financed us both! There: the one materialist analysis I will ever sign." }
            ],
            tension: "Two prophets of rupture, one whole step apart, each hearing the other as the mediocrity to come.",
            resolution: "A major second - neighbors arguing through the wall. Both damned the world that fed them; both dread the same contented last man. One step apart is how they began, and how they part."
        },

        'duo_A_C': {
            philosophers: ["marx", "hobbes"],
            title: "Order and Revolution",
            exchanges: [
                { speaker: "hobbes", text: "Your revolution, Karl, will merely replace one sovereign with another. Men do not shed the need for the sword by changing whose hand holds it." },
                { speaker: "marx", text: "Your Leviathan is a guard dog with one master, Thomas - the owning class. When classes dissolve, the state does not fall to a new sovereign. It withers, like a muscle nobody uses." },
                { speaker: "hobbes", text: "Nothing in nature withers while it still eats, and no state has ever stopped eating. Show me one sovereign, anywhere in history, who dissolved himself." },
                { speaker: "marx", text: "Show me one who proved eternal! Your own book is my evidence, Thomas: if the state was made by men in history, history can unmake it. You built the Leviathan a cradle - do not be astonished that I have measured its grave." }
            ],
            tension: "Both take power seriously enough to fear it; only one believes it can end.",
            resolution: "A minor third - the darker consonance. They share one iron premise: whoever forgets the reality of power becomes its next meal. On that, grimly, they harmonize."
        },

        'duo_A_D': {
            philosophers: ["marx", "locke"],
            title: "Property and Theft",
            exchanges: [
                { speaker: "marx", text: "Property is theft, John! I took your own labor theory of value to its conclusion, and it indicts your entire system. You handed me the evidence yourself!" },
                { speaker: "locke", text: "You've twisted it, Karl. I said labor creates property - not that wage labor is theft. The worker consents to the exchange." },
                { speaker: "marx", text: "Consents! The 'free' laborer consents as a drowning man consents to the price of the rope. He mixes his labor with nature all day, John - and it is your class that pockets the mixture." },
                { speaker: "locke", text: "Then indict the corruption, not the principle. Strip a man of what his hands have made and you have not freed labor - you have appointed a new taker. Even your commune must answer: who keeps the harvest?" }
            ],
            tension: "One principle, two blades: labor as the root of ownership, or ownership as the theft of labor.",
            resolution: "A perfect fourth - stable, but only just. Labor is sacred to both; the quarrel is who may collect its interest. The chord holds as long as no one mentions the mill."
        },

        'duo_A_E': {
            philosophers: ["marx", "rousseau"],
            title: "Two Critics of Property",
            exchanges: [
                { speaker: "rousseau", text: "Karl, we both watched property corrupt everything it touched. But you would cure it with industry - the very engine of the disease!" },
                { speaker: "marx", text: "And you would cure it with homesickness, Jean-Jacques! There is no road back. We go through capitalism to what lies beyond it, or we do not go at all." },
                { speaker: "rousseau", text: "Through! Always 'through' with you moderns - through the furnace, through the ledger, through the misery of the present toward a future that never quite arrives. I ask only that we remember what we were before the first fence." },
                { speaker: "marx", text: "Read your own second Discourse! You found the crime - the first man who enclosed a field and called it his. I merely traced the culprit's address. Your nostalgia mourns the theft, Jean-Jacques. My history returns the goods." }
            ],
            tension: "The same wound, two dressings: the memory of Eden, or the road out the far side of the fall.",
            resolution: "A perfect fifth - the widest agreement two notes can hold. Property broke something human; each built his life's work on that shared certainty, one room apart."
        },

        'duo_A_F': {
            philosophers: ["marx", "voltaire"],
            title: "Enlightenment and Revolution",
            exchanges: [
                { speaker: "voltaire", text: "My dear Karl, I fought superstition with wit; you fight capital with manifestos. Mine could be read aloud at dinner. Tell me, which of us was banned in more countries? I ask purely as a connoisseur." },
                { speaker: "marx", text: "You mocked the priests while dining with their kings! Your enlightenment was a salon entertainment, Voltaire - candlelight for the bourgeoisie while the kitchen stayed dark." },
                { speaker: "voltaire", text: "One learns the menu before one burns the kitchen. My little pamphlets opened more prison doors than your barricades, monsieur - and at a fraction of the funerals." },
                { speaker: "marx", text: "Your pamphlets sharpened a guillotine you were spared the sight of. Critique is the beginning - I said so myself! But the philosophers have only interpreted the world. The point is to change it." }
            ],
            tension: "The smirk and the manifesto, each certain the other stopped halfway.",
            resolution: "A minor sixth - elegant and faintly tragic. Wit laid the fire and theory fed it; neither man can mark the line where irony ends and insurrection begins."
        },

        'duo_A_G': {
            philosophers: ["marx", "mill"],
            title: "The Greatest Good",
            exchanges: [
                { speaker: "mill", text: "Karl, we want the same thing - human flourishing! But your collective would obliterate the very individuals who are supposed to do the flourishing." },
                { speaker: "marx", text: "Your 'individuals' are obliterated already, John - alienated from their labor, from each other, from themselves! You defend a freedom they have never once been free to use. I would hand it to them whole." },
                { speaker: "mill", text: "Hand it to them - by decree? I have watched what majorities do with unchecked power, and your class is simply the largest majority ever assembled. What shelters the one worker who dissents?" },
                { speaker: "marx", text: "The same thing that shelters him now: nothing. At least my nothing is honest! Your dissenter's liberty is a Sunday liberty, John - he may say what he pleases, provided he returns the loom on Monday." }
            ],
            tension: "Flourishing counted one by one, or restored class by class - each hears the other subtracting someone.",
            resolution: "A minor seventh - the interval that asks for one more chord. Both serve humanity: one counts heads, the other counts hands, and the full accounting is still owed."
        },

        'duo_B_C': {
            philosophers: ["nietzsche", "hobbes"],
            title: "Leviathan and Overman",
            exchanges: [
                { speaker: "hobbes", text: "Your Overman, Friedrich - what is he but my state of nature issued a library card? Remove the common power, and men like him do not create values. They create widows." },
                { speaker: "nietzsche", text: "And your Leviathan is fear cast in bronze, Thomas! You met the abyss and built a bureaucracy on top of it. I met the same abyss - and learned to dance at the edge." },
                { speaker: "hobbes", text: "Dancing at the abyss is fine sport for one professor with a pension. I legislate for the millions beneath him, who fall in." },
                { speaker: "nietzsche", text: "No - you legislate for their fear, and notarize the cage as a covenant! Listen to how close our notes are, Thomas: a half-step. You looked into man and flinched. I looked and laughed. That semitone is the whole of philosophy." }
            ],
            tension: "The two notes closest together and hardest to sound at once: terror managed, terror transfigured.",
            resolution: "A minor second - dissonance itself. Both begin from the same dreadful glimpse of man uncaged; they grind because neither will look away first. The friction is the music."
        },

        'duo_B_D': {
            philosophers: ["nietzsche", "locke"],
            title: "Natural Rights vs. Created Values",
            exchanges: [
                { speaker: "locke", text: "Natural rights exist independent of human will, Friedrich. They are discovered, not created - as one discovers a law of motion, not by preferring it." },
                { speaker: "nietzsche", text: "There is nothing 'natural' about your rights, John! They are Christian morality in a powdered wig - the slave revolt in ethics, notarized. All values are created. The only honest question is: by whom, and for whose benefit?" },
                { speaker: "locke", text: "By reason, which is neither mine nor yours but common to everyone who consults it. Call that Christian if you like - the arithmetic works in any church, or in none." },
                { speaker: "nietzsche", text: "You dress your preferences in geometry and call the tailoring 'nature.' Have the courage of your own creation, John! You MADE those rights. They are magnificent - as inventions." }
            ],
            tension: "Rights as eternal truths versus rights as noble lies - and both men need them believed.",
            resolution: "The chord lands minor, and even Nietzsche softens: if rights are inventions, says the silence between them, then inventing them was the most sacred thing men ever did."
        },

        'duo_B_E': {
            philosophers: ["nietzsche", "rousseau"],
            title: "Authenticity Wars",
            exchanges: [
                { speaker: "rousseau", text: "Friedrich, we both despise the masks society forces on us. But you would become something new - I seek what we already were, before the fitting rooms of civilization." },
                { speaker: "nietzsche", text: "Your 'authentic self' is the greatest mask of all, Jean-Jacques! There is no self to find - only one to create. Your nostalgia is weakness wearing virtue's costume." },
                { speaker: "rousseau", text: "*hand to his chest* You wound me with my own longing. But answer this, creator: from what quarry will your invented self be cut, if not from the nature you deny exists?" },
                { speaker: "nietzsche", text: "From everything I have suffered and overcome - including you! You are half my ancestry and all of my warning, Jean-Jacques: the first modern man to mistake his wounds for wings." }
            ],
            tension: "The authentic self: discovered in nature's mirror, or forged in will's furnace?",
            resolution: "A perfect fourth - plainsong, austere and open. Both flee the same masked city by opposite gates; at this distance, in the dark, their footsteps keep time."
        },

        'duo_B_F': {
            philosophers: ["nietzsche", "voltaire"],
            title: "The Satirist and the Prophet",
            exchanges: [
                { speaker: "voltaire", text: "*adjusting spectacles* So, young Friedrich, you've killed God. Congratulations. I spent my whole life mocking His supposed servants, and here you come with a funeral announcement. Tell me - was it quick?" },
                { speaker: "nietzsche", text: "*wild-eyed* Quick? QUICK? It took two thousand years of Christianity slowly poisoning itself! And you - you court jester of the Enlightenment - you were the gravedigger who thought he was just gardening!" },
                { speaker: "voltaire", text: "Gardening is honest work. I pruned superstition so that reason could breathe. You, monsieur, dynamite the whole garden and call the crater a cathedral." },
                { speaker: "nietzsche", text: "Because your pruned garden grew nothing but shopkeepers! You cleared away God and kept His morality - the furniture of a house you demolished. I ask what you never dared: what deserves to live in the ruins?" }
            ],
            tension: "The wit and the hammer strike the same church - and sound the devil's own interval.",
            resolution: "Neither yields, and the chord refuses to settle. The tritone was banned from churches, after all. Both men find this deeply satisfying."
        },

        'duo_B_G': {
            philosophers: ["nietzsche", "mill"],
            title: "Utility vs. Greatness",
            exchanges: [
                { speaker: "mill", text: "Friedrich, surely you must see that human happiness is the only rational foundation for ethics. What else could goodness even mean?" },
                { speaker: "nietzsche", text: "Happiness! The daydream of English shopkeepers! What of greatness, John? What of the tragedy that ennobles? Your utility breeds only comfortable last men, blinking at the sun." },
                { speaker: "mill", text: "Comfortable! Friedrich, I was raised as a calculating machine and it nearly killed me - poetry saved my life, not arithmetic. It is better to be Socrates dissatisfied than a fool satisfied. I built that room into my doctrine myself." },
                { speaker: "nietzsche", text: "Then you are better than your doctrine - the kindest thing I shall say all evening. But a philosophy is judged by its average tenants, not its architect, John. And yours rents so very comfortably to mediocrity." }
            ],
            tension: "The greatest happiness against the highest man - courtesy against lightning.",
            resolution: "A minor sixth - the poets' interval, sweet with an ache in it. Mill concedes that greatness matters; Nietzsche concedes Mill is no last man. Socrates dissatisfied signs both ledgers."
        },

        'duo_C_D': {
            philosophers: ["hobbes", "locke"],
            title: "The Social Contract Debate",
            exchanges: [
                { speaker: "hobbes", text: "Ah, John! Still peddling your fantasy of reasonable men in nature? Without fear, without the sword - what stops them from tearing each other apart?" },
                { speaker: "locke", text: "Thomas, your pessimism blinds you. Reason is not a thin veneer over brutishness - it is our essence. Men can covenant without a Leviathan breathing down their necks." },
                { speaker: "hobbes", text: "Essence! I wrote my book during a war fought entirely by men of essence, John - every one of them certain that reason rode on his side. Your reasonable men agree splendidly, right up until the harvest fails." },
                { speaker: "locke", text: "And your frightened men obey splendidly, right up until the sovereign fails - and then what? You can offer only a new terror. My contract survives its magistrates, Thomas. Yours dies with its master." }
            ],
            tension: "Two contracts one step apart: one signed in fear, one signed in trust.",
            resolution: "A major second - a single step, and what a step: from 'men must be governed' to 'men may govern themselves.' Every constitution since is tuned somewhere between these two notes."
        },

        'duo_C_E': {
            philosophers: ["hobbes", "rousseau"],
            title: "The State of Nature",
            exchanges: [
                { speaker: "rousseau", text: "Thomas, you paint natural man as a wolf! But it was YOUR precious civilization that taught him to bite. You did the sitting for your own portrait." },
                { speaker: "hobbes", text: "Romantic fool! Your noble savage is a fever dream in Alpine scenery. Remove society's constraints for one hungry winter and watch your gentle lambs learn the old arithmetic." },
                { speaker: "rousseau", text: "I do not ask you to believe in lambs - only to check the date on your evidence. You met man AFTER the markets and muskets had finished with him, and mistook the patient's fever for his face." },
                { speaker: "hobbes", text: "And you met him nowhere at all! But grant your fable, Jean-Jacques: if society made the wolf, then society is made of wolves now - and my sovereign remains exactly as necessary as before. Your Eden changes nothing but the epitaph." }
            ],
            tension: "Two portraits of our first face, painted from memory by men who never saw it.",
            resolution: "A major third, bright and unearned - like every story about origins. Neither remembered; both imagined; and each imagined precisely the first man his politics required."
        },

        'duo_C_F': {
            philosophers: ["hobbes", "voltaire"],
            title: "Fear vs. Wit",
            exchanges: [
                { speaker: "voltaire", text: "Thomas, you would govern men by fear. I prefer ridicule - it is cheaper, funnier, and leaves no orphans. Which of us is the greater realist?" },
                { speaker: "hobbes", text: "Ridicule works only where men are safe enough to laugh! Without the sovereign's peace, Monsieur, your glittering salon is a battlefield with better upholstery." },
                { speaker: "voltaire", text: "Safe! I was thrashed by a nobleman's lackeys and then jailed for the impertinence of having been thrashed. Your sovereign held the cudgel's coat, Thomas. Forgive me if I keep my wit as a second sword." },
                { speaker: "hobbes", text: "Keep it - and observe that you carried it to England to draw it freely, under a crown strong enough to ignore you. The joke requires a stage, Monsieur. The stage requires a guard." }
            ],
            tension: "The pen or the sword - and the awkward fact that the pen writes best inside the sword's peace.",
            resolution: "A perfect fourth, the herald's interval. The laugh needs the guard; the guard, unmocked, becomes the menace. Wit and sword circle one another - in tune, and never quite in trust."
        },

        'duo_C_G': {
            philosophers: ["hobbes", "mill"],
            title: "Security vs. Liberty",
            exchanges: [
                { speaker: "hobbes", text: "Your liberty, John Stuart, is a luxury purchased by sovereign power. There is no freedom of speech in the state of nature - only last words." },
                { speaker: "mill", text: "And your sovereign becomes the very menace he was hired against, Thomas! Security purchased with liberty is a ransom, not a price - and the kidnapper never runs short of emergencies." },
                { speaker: "hobbes", text: "Name me the year your liberties were worth more than your walls. There is no harm principle in a city under siege, John - there is bread, and the man who holds the gate." },
                { speaker: "mill", text: "And when the siege lifts? The gatekeeper never resigns. Every emergency leaves the hinge of liberty a little stiffer - someone must remain free to ask whether the enemy is still out there at all." }
            ],
            tension: "The oldest ledger in politics: how much freedom for how much safety, and who audits the exchange?",
            resolution: "A perfect fifth - the strongest consonance there is, and hollow without a third. Security and liberty sound mighty together; the chord's true character waits on what you place between them."
        },

        'duo_D_E': {
            philosophers: ["locke", "rousseau"],
            title: "Two Liberties",
            exchanges: [
                { speaker: "locke", text: "Jean-Jacques, we both champion liberty, yet mean such different things by it that we might as well be playing different instruments." },
                { speaker: "rousseau", text: "Yours is the liberty to own, John. Mine is liberty from ownership - from the endless comparing that property breeds in us. You freed the purse and called it the man." },
                { speaker: "locke", text: "From ownership! The shirt on your back and the pen in your hand became property the instant your labor touched them. Without 'mine,' the word 'yours' has no meaning - and without either, no theft can even be named." },
                { speaker: "rousseau", text: "The first fence was made of words, John! Before 'mine' there was enough. After it came envy, then law to guard the envy, then philosophy to flatter the law. You, my dear friend, are the third fence." }
            ],
            tension: "Liberty to possess against liberty from possession - property as freedom's foundation, or its first cage.",
            resolution: "A major second - two liberties one step apart, each calling the other captivity. Politics is the art of walking that step every day without falling."
        },

        'duo_D_F': {
            philosophers: ["locke", "voltaire"],
            title: "Rights and Ridicule",
            exchanges: [
                { speaker: "locke", text: "You mock the powerful with surpassing skill, Voltaire. But mockery cannot establish a single right. When the laughter dies down, what stands?" },
                { speaker: "voltaire", text: "And your careful treatises gather dust on the shelves of the men they indict! My pamphlets have toppled bishops before breakfast, John. Laughter travels where logic must show papers at the border." },
                { speaker: "locke", text: "Toppled bishops leave room for new bishops. Unless something is built where they stood - consent, law, right - your wit merely rotates the tyrants." },
                { speaker: "voltaire", text: "Whereas unbuilt cathedrals fall on no one. Very well: you draft the constitution, and I shall keep the crowd awake for the reading. Neither of us alone is sufficient, John. Together we are very nearly a revolution." }
            ],
            tension: "The treatise no one reads against the joke no one forgets.",
            resolution: "A minor third, warm in its melancholy: the idea gives the laughter something to defend, and the laughter gives the idea somewhere to live. Each is the other's memory."
        },

        'duo_D_G': {
            philosophers: ["locke", "mill"],
            title: "The Liberty Lineage",
            exchanges: [
                { speaker: "locke", text: "I planted the seed, John Stuart: natural liberty, limited government, consent of the governed. Be careful what you prune in the name of tidiness." },
                { speaker: "mill", text: "The overgrowth wanted pruning, sir. Your natural rights needed a working fence line - the harm principle. One clear rule against tyranny on one side and busybodies on the other." },
                { speaker: "locke", text: "But mind your foundations. Cut right away from nature and nature's God, and liberty hangs from a single thread - usefulness. Threads snap, John, whenever the arithmetic changes." },
                { speaker: "mill", text: "The thread has held my weight so far - but I take the warning. Then let us braid: your rights for the foundation, my principle for the fence, and dissent to walk the perimeter. Liberty is not inherited, sir. It is maintained." }
            ],
            tension: "Master and heir survey the estate of liberty: one asks what founds it, the other what fences it.",
            resolution: "A perfect fourth - plain, load-bearing, cathedral masonry. The lineage holds: rights as the stone, utility as the mortar, and argument as the maintenance schedule."
        },

        'duo_E_F': {
            philosophers: ["rousseau", "voltaire"],
            title: "The Civilized Quarrel",
            exchanges: [
                { speaker: "voltaire", text: "My dear Jean-Jacques, I received your book against the human race. Never has so much wit been spent making us long to be beasts. Reading you, one is seized by the urge to walk on all fours." },
                { speaker: "rousseau", text: "*coldly* And yet tonight, Monsieur, you will dine with the very men who grind down the people you claim to champion. My wilderness is more honest than your salon." },
                { speaker: "voltaire", text: "Honest! Jean-Jacques, no man on earth performs sincerity with greater artistry. I at least admit my theater - and I buy my friends their tickets." },
                { speaker: "rousseau", text: "Better a performer who weeps real tears than a wit who laughs so he need never feel! You fear me, Voltaire, because I showed Europe the one thing your genius could not counterfeit: a heart." }
            ],
            tension: "Two Enlightenment giants a half-step apart - close enough to share a century, far too close to share a room.",
            resolution: "A minor second, the interval that beats and stings. They died five weeks apart and lie across the aisle from each other in the Panthéon - still, faintly, arguing. Some dissonances are how history keeps time."
        },

        'duo_E_G': {
            philosophers: ["rousseau", "mill"],
            title: "General Will vs. Individual",
            exchanges: [
                { speaker: "rousseau", text: "John Stuart, your individual liberty is selfishness in respectable dress. The general will asks a higher question than 'what do I want?' - it asks what WE require!" },
                { speaker: "mill", text: "And who pronounces this 'we,' Jean-Jacques? The moment you force a man to be free, you have invented the most dangerous tyrant of all - the one with a clean conscience." },
                { speaker: "rousseau", text: "The general will is not the majority counting heads, John - it is each citizen asking 'what is best for us' instead of 'what is best for me.' The tyrant is precisely the man who cannot stop saying 'me.'" },
                { speaker: "mill", text: "A beautiful question - and someone must still tally the answers. I have heard 'us' pronounced by remarkably few mouths, Jean-Jacques. Guard the dissenter first: he is how 'us' finds out it was wrong." }
            ],
            tension: "The collective good against individual sovereignty - democracy interrogating its own pronoun.",
            resolution: "A minor third, earnest and shadowed. The general will without dissent is tyranny; dissent without an 'us' is noise. Each keeps the other honest - which may be the general will after all."
        },

        'duo_F_G': {
            philosophers: ["voltaire", "mill"],
            title: "Expression's Champions",
            exchanges: [
                { speaker: "voltaire", text: "You systematized what I merely practiced, John Stuart - free speech as principle rather than privilege. I confess your version is more durable. Mine was more fun." },
                { speaker: "mill", text: "Yours was also necessary, sir. My principle would never have survived a censor; your jokes walked straight past them wearing the censor's own hat. Theory owes a great debt to smuggling." },
                { speaker: "voltaire", text: "Then we agree - alarming. Let me test the merchandise: must I defend the speech of the men who had me beaten? The fanatics, the fools, the critics of my plays?" },
                { speaker: "mill", text: "Especially theirs. If all mankind minus one were of one opinion, silencing that one would be no more just than his silencing all mankind. Even the fool may be holding truth's other half - even, Voltaire, your critics." }
            ],
            tension: "The smuggler and the legislator of free expression, comparing methods across a century.",
            resolution: "A major second - two workmen a step apart on the same scaffold. Truth needs no protection from challenge, only from silence; one man built that into law, the other into laughter."
        }
    },

    // ========================================
    // THREE-NOTE SYNTHESES (35 trios)
    // ========================================
    threeNote: {
        'trio_A_B_C': {
            philosophers: ["marx", "nietzsche", "hobbes"],
            title: "Will to Total Power",
            arendtAppears: true,
            preamble: "Obedience, revolution, will: three men who look power in the eye - and something behind them looks back.",
            exchanges: [
                { speaker: "hobbes", text: "I do not worship power, gentlemen - I underwrite it. One sovereign, absolute and undivided, is the cheapest peace mankind can purchase. I examined the alternative closely; England was the invoice." },
                { speaker: "marx", text: "Cheap for whom, Thomas? Your Leviathan keeps the peace of the marketplace - order above, extraction below. Power that guards property is not a referee; it is one class armed and the other billed." },
                { speaker: "nietzsche", text: "*delighted* The underwriter and the auditor! You both handle power like a regrettable expense. Hypocrites - life ITSELF is will to power! Your sovereign and your revolution are merely its Sunday clothes." }
            ],
            arendtEntry: {
                intro: "The reels slow of their own accord, and the air goes cold as an archive. A woman who catalogued the century's ruins is standing among them.",
                line: "I met your will to power, gentlemen - organized, uniformed, entirely sincere. It did not want obedience, or justice, or greatness. It wanted human beings predictable, and then it wanted them superfluous. Total power is not power perfected. It is the end of anything beginning at all."
            },
            climax: "Three grammars of power meet the century that conjugated them fully - and the notes refuse to combine.",
            resolution: "No chord: three powers that cannot share a root. And power hoarded, seized, or unleashed still needs the one thing it cannot manufacture - other people, unpredictable and plural."
        },

        'trio_A_C_E': {
            philosophers: ["marx", "hobbes", "rousseau"],
            title: "Origins of Oppression",
            arendtAppears: true,
            preamble: "Where does the first chain come from? Three answers, each reaching further back than the last.",
            exchanges: [
                { speaker: "hobbes", text: "Oppression is no mystery, gentlemen. Remove the sovereign and every man oppresses his neighbor freehand. I offer one master to spare you ten thousand - the arithmetic has never been refuted." },
                { speaker: "rousseau", text: "*quietly, dangerously* The first master came earlier, Thomas. He fenced a field, said 'this is mine,' and found neighbors simple enough to believe him. Your Leviathan does not prevent that crime - it patrols the fence." },
                { speaker: "marx", text: "Jean-Jacques, you found the scene of the crime and stopped to weep over it! The fence is not a lie men believed - it is a relation men reproduce. Every epoch rebuilds it: land, then loom, then ledger." },
                { speaker: "hobbes", text: "And every epoch, Herr Marx, rebuilds the graves of those who tore it down carelessly. I have attended the digging. Twice." }
            ],
            arendtEntry: {
                intro: "The lamps soften to something like candlelight. A survivor enters the old argument gently, the way one enters a house in mourning.",
                line: "You hunt for the first oppression as if finding it would undo the last. I studied the newest kind. It needed no fence and no sovereign - only loneliness. People who belong to nothing will follow anything. The chain begins where the space between us dies."
            },
            climax: "Three origins - fear, fence, factory - and a fourth that no one proposed: abandonment.",
            resolution: "A minor - true accord at last, and mournful for it. On this much they agree: the first thing taken was each other. Whatever oppression is, its cure begins in company."
        },

        'trio_A_C_G': {
            philosophers: ["marx", "hobbes", "mill"],
            title: "The Totalitarian Temptation",
            arendtAppears: true,
            preamble: "Absolute sovereignty, total revolution, and one man asking where the exit is.",
            exchanges: [
                { speaker: "hobbes", text: "Total obedience, freely covenanted - that is the price of never again watching neighbors burn each other's barns. I saw England devour itself. I will pay it." },
                { speaker: "marx", text: "Your Leviathan guards the barns, Thomas, and asks no questions about who owns them. My dictatorship of the proletariat is total only as a cure is total: it means to abolish itself." },
                { speaker: "mill", text: "Forgive me, but I have heard both promises before - the sovereign who serves, the emergency that ends. Where, in either of your totalities, does one person stand up and say no?" }
            ],
            arendtEntry: {
                intro: "The lamps dim. The twentieth century enters the room, uninvited but unavoidable.",
                line: "I have seen where your totalities lead - not in theory, in practice. The total state does not prevent chaos; it perfects it. It does not end struggle; it makes struggle impossible, by making human beings superfluous. And it begins, always, with a philosophy that promised to keep them safe."
            },
            climax: "Three totalities, one witness. The cluster will not resolve - something in it refuses to be perfected.",
            resolution: "These notes form no chord, and that refusal is the lesson. Plurality is not harmony's failure; it is freedom's sound. Keep every voice where the others can hear it."
        },

        'trio_B_C_F': {
            philosophers: ["nietzsche", "hobbes", "voltaire"],
            title: "Reason and Its Enemies",
            arendtAppears: true,
            preamble: "Reason's champion, reason's accountant, and the man with the hammer walk into the dark.",
            exchanges: [
                { speaker: "voltaire", text: "*holding a candle aloft* Reason, gentlemen - the one flame that never burned anyone at the stake. I spent a lifetime carrying it into cathedrals and watching the bats scatter." },
                { speaker: "hobbes", text: "A candle held by an ape, Monsieur. Reason is nothing but reckoning - addition and subtraction in the service of appetite. Men do not follow the light; they follow the sword that carries it." },
                { speaker: "nietzsche", text: "*laughing* The Frenchman worships the candle, the Englishman sells candlesticks! Your 'Reason' is the last Christian, gentlemen - God's ghost gone respectable. I test idols with a hammer, and this one rings hollow." },
                { speaker: "voltaire", text: "Hollow, Friedrich? Ask Jean Calas, broken on the wheel by men of perfect faith, what the hollow thing might have spared him. Mock my candle when you have sat in the Bastille without one." }
            ],
            arendtEntry: {
                intro: "The gaslight steadies into something colder - the fluorescent hum of an office where terrible arithmetic was once done neatly.",
                line: "I attended the trial of a reasonable man. His files were in order, his syllogisms held, his conscience was clear. Reason computes whatever it is fed, gentlemen. What failed in him was smaller and older - the habit of thinking, of conversing with oneself. No hammer breaks that, and no candle replaces it."
            },
            climax: "Reason praised, priced, and shattered - then handed its own employment record.",
            resolution: "These notes agree on no key, and neither do these men - except here: reason is an instrument. Everything depends on who is playing, and for whom."
        },

        'trio_C_D_E': {
            philosophers: ["hobbes", "locke", "rousseau"],
            title: "The Social Contract Summit",
            arendtAppears: false,
            preamble: "The three architects of social contract theory face each other across the centuries.",
            exchanges: [
                { speaker: "hobbes", text: "We leave nature because it is INTOLERABLE, gentlemen. Solitary, poor, nasty, brutish, short - I did not choose those words for their music. I chose them while England demonstrated each one." },
                { speaker: "locke", text: "You describe a war, Thomas, and call it a birthplace. Men kept promises before there were kings to enforce them - the contract does not create our reason; it merely hires it a magistrate." },
                { speaker: "rousseau", text: "*bitterly* You both begin too late! Your 'state of nature' already contains property, competition, comparison. The TRUE natural state was peaceful solitude. We should never have left." },
                { speaker: "hobbes", text: "The woods are that way, Jean-Jacques. Send word how the peace holds - if anyone survives to carry the letter." }
            ],
            climax: "Three contracts, three motives: fear, reason, and the suspicion that no contract was ever needed.",
            resolution: "No common key, but one common clause: there is no way back. Fear, reason, and regret all sign it - the argument is over the terms, and it never adjourns."
        },

        'trio_C_D_F': {
            philosophers: ["hobbes", "locke", "voltaire"],
            title: "Power, Rights, and Ridicule",
            arendtAppears: false,
            preamble: "The absolutist, the liberal, and the satirist walk into a salon...",
            exchanges: [
                { speaker: "voltaire", text: "*sipping wine* Gentlemen, you both write such serious treatises! One demands a tyrant, the other justifies rebellion. I merely suggest we laugh at both." },
                { speaker: "hobbes", text: "Laughter has never stopped a pike, Monsieur. I have seen what fills a street when the jokes run out." },
                { speaker: "locke", text: "And yet consider, Thomas: a magistrate men laugh at cannot claim divine right with a straight face. Monsieur Voltaire supplies the ridicule; I supply the footnotes. Between us, the throne shrinks to a chair." },
                { speaker: "voltaire", text: "*refilling his glass* A chair! There is the whole revolution, John. A king is merely a man who has not yet been laughed at from sufficiently close range." }
            ],
            climax: "The sword keeps the peace, the law binds the sword, and the joke asks who is holding it.",
            resolution: "No chord forms - fear, law, and laughter refuse one key. But tyranny requires an audience that keeps a straight face, and this trio never will."
        },

        'trio_D_E_F': {
            philosophers: ["locke", "rousseau", "voltaire"],
            title: "The Enlightenment Debate",
            arendtAppears: false,
            preamble: "Three voices of the Age of Reason - who agreed on almost nothing.",
            exchanges: [
                { speaker: "voltaire", text: "Reason and progress! We advance from darkness to light!" },
                { speaker: "rousseau", text: "Your 'progress' is merely corruption with better manners. We advance from innocence to misery!" },
                { speaker: "locke", text: "Gentlemen, perhaps the question is not progress or regress, but how to preserve what is good in both nature and society." }
            ],
            climax: "Three Enlightenment thinkers who disagree on what enlightenment means.",
            resolution: "Perhaps the Enlightenment was never one thing, but an argument - and the argument continues."
        },

        'trio_D_E_G': {
            philosophers: ["locke", "rousseau", "mill"],
            title: "The Liberty Lineage",
            arendtAppears: false,
            preamble: "Three centuries of freedom's philosophy in conversation.",
            exchanges: [
                { speaker: "locke", text: "I planted the seed: natural liberty, limited government, consent of the governed." },
                { speaker: "rousseau", text: "I watered it with paradox: to be truly free, we must sometimes be forced to be free. The general will liberates." },
                { speaker: "mill", text: "I pruned your overgrowth, Jean-Jacques. Liberty requires only one limit: no harm to others. The rest is tyranny, however well-intentioned." }
            ],
            climax: "Freedom's tree has grown strange branches. Which shall we prune?",
            resolution: "From natural rights to general will to harm principle - liberty evolves, each generation correcting the last."
        },

        'trio_D_F_G': {
            philosophers: ["locke", "voltaire", "mill"],
            title: "The Public Sphere",
            arendtAppears: true,
            preamble: "Three champions of free expression and public debate.",
            exchanges: [
                { speaker: "locke", text: "Rights of expression must be protected by law - they are natural endowments of every rational being." },
                { speaker: "voltaire", text: "And exercised vigorously! Mock the powerful, challenge the orthodox, let no sacred cow go unkicked!" },
                { speaker: "mill", text: "But protected even for the unpopular - especially for the unpopular. Truth emerges from collision of opinions, not suppression." }
            ],
            arendtEntry: {
                intro: "A voice that has theorized the public realm joins them.",
                line: "You speak of speech, but what of action? The public sphere is not merely where we talk, but where we appear to each other as who we are - where we act together to create something new."
            },
            climax: "Expression defended - then expanded to include political action itself.",
            resolution: "The public sphere is not just protection from power, but the space where power is created anew."
        },

        'trio_E_F_G': {
            philosophers: ["rousseau", "voltaire", "mill"],
            title: "Democratic Voice",
            arendtAppears: true,
            preamble: "What gives the people voice? Three theories of democratic expression.",
            exchanges: [
                { speaker: "rousseau", text: "The general will must speak as one - not the will of all, that selfish arithmetic, but the common good itself!" },
                { speaker: "voltaire", text: "One voice? Tyranny by another name! Let a thousand voices contend - truth emerges from the clash." },
                { speaker: "mill", text: "Both liberty to speak AND protection for the minority voice. Democracy dies when dissent is silenced." }
            ],
            arendtEntry: {
                intro: "A voice that has seen democracies fail adds perspective.",
                line: "Democracy is not merely voting or speaking. It is the capacity to begin - to act in concert, to create something that did not exist before. When that capacity dies, elections become mere rituals."
            },
            climax: "Voice, vote, and action - what truly makes democracy live?",
            resolution: "Perhaps democratic voice is not just expression but creation - the capacity to begin anew together."
        },

        'trio_A_B_G': {
            philosophers: ["marx", "nietzsche", "mill"],
            title: "The Individual and the Mass",
            arendtAppears: false,
            preamble: "Three radically different visions of human flourishing collide.",
            exchanges: [
                { speaker: "marx", text: "The individual is a bourgeois fiction! True human development requires species-being - collective consciousness!" },
                { speaker: "nietzsche", text: "Collective consciousness? Herd mentality! The mass drags down the exceptional. Only the individual creates value!" },
                { speaker: "mill", text: "You're both half-right and entirely wrong. Individuals flourish within society - neither absorbed by it nor against it." }
            ],
            climax: "The self: dissolved in collective, exalted above herd, or balanced between?",
            resolution: "Perhaps the individual and collective are not enemies but dance partners, each making the other possible."
        },

        'trio_A_B_D': {
            philosophers: ["marx", "nietzsche", "locke"],
            title: "Rights, Power, and Revolution",
            arendtAppears: false,
            preamble: "Three visions of human potential clash: natural rights, will to power, and collective liberation.",
            exchanges: [
                { speaker: "locke", text: "Every person is born with natural rights - life, liberty, property. These exist before any state or collective!" },
                { speaker: "nietzsche", text: "Your 'natural rights' are convenient fictions, John! There is only the will to power - the drive to overcome and create." },
                { speaker: "marx", text: "You both miss the point! Rights without material equality are empty promises. Power without class consciousness is mere ego." }
            ],
            climax: "Individual rights, individual will, collective power - three languages for human freedom.",
            resolution: "Perhaps each captures a dimension the others miss: Locke the legal, Nietzsche the personal, Marx the economic."
        },

        'trio_A_B_E': {
            philosophers: ["marx", "nietzsche", "rousseau"],
            title: "The Corruption Debate",
            arendtAppears: false,
            preamble: "Three thinkers who saw society as corrupting - but disagreed on everything else.",
            exchanges: [
                { speaker: "rousseau", text: "Civilization corrupts our natural goodness! We were born free but everywhere are in chains." },
                { speaker: "marx", text: "Not civilization, Jean-Jacques - capitalism! The chains are economic, not metaphysical." },
                { speaker: "nietzsche", text: "You both want to return to some imagined innocence! I say: embrace the corruption, overcome it, become something greater!" }
            ],
            climax: "Three diagnoses of the human condition, three incompatible cures.",
            resolution: "They agree we are sick. The treatment plans could not be more different."
        },

        'trio_A_B_F': {
            philosophers: ["marx", "nietzsche", "voltaire"],
            title: "Critics of the Old Order",
            arendtAppears: false,
            preamble: "Three demolition experts of traditional authority meet in the rubble.",
            exchanges: [
                { speaker: "voltaire", text: "I demolished superstition with wit! Ecrasez l'infame - crush the infamous thing!" },
                { speaker: "nietzsche", text: "You demolished the church but kept its morality, Voltaire. God is dead, but his shadow lingers in your 'reason.'" },
                { speaker: "marx", text: "You both attack symptoms! Religion, morality - these are superstructure. Change the economic base and they crumble on their own." }
            ],
            climax: "Three hammers, three targets: superstition, morality, capitalism.",
            resolution: "Perhaps the old order had more load-bearing walls than any of them realized."
        },

        'trio_A_C_D': {
            philosophers: ["marx", "hobbes", "locke"],
            title: "The State Debate",
            arendtAppears: true,
            preamble: "Three theorists of the state confront each other across the centuries.",
            exchanges: [
                { speaker: "hobbes", text: "The state is our salvation from the war of all against all! Without the Leviathan, chaos!" },
                { speaker: "locke", text: "The state exists only to protect natural rights, Thomas. When it exceeds that mandate, we may resist." },
                { speaker: "marx", text: "You both mystify the state! It is simply the executive committee of the ruling class - nothing more." }
            ],
            arendtEntry: {
                intro: "A voice that has seen states become monstrous speaks.",
                line: "The state can protect or devour. What matters is the space it leaves for political action - for citizens to appear to each other as equals."
            },
            climax: "Salvation, servant, or instrument of oppression?",
            resolution: "The state is all of these - the question is which face it shows to whom."
        },

        'trio_A_C_F': {
            philosophers: ["marx", "hobbes", "voltaire"],
            title: "Power and Its Critics",
            arendtAppears: false,
            preamble: "The absolutist, the revolutionary, and the satirist debate the nature of power.",
            exchanges: [
                { speaker: "hobbes", text: "Power must be absolute and indivisible! Divided sovereignty is no sovereignty at all." },
                { speaker: "voltaire", text: "Absolute power corrupts absolutely, Thomas. Better to mock tyrants than to justify them." },
                { speaker: "marx", text: "You both miss the real power - economic power! Political tyranny is merely its servant." }
            ],
            climax: "Absolute sovereignty, enlightened criticism, economic revolution.",
            resolution: "Each sees a different face of power - and fears a different abuse."
        },

        'trio_A_D_E': {
            philosophers: ["marx", "locke", "rousseau"],
            title: "Property and Its Discontents",
            arendtAppears: false,
            preamble: "Three thinkers who wrestled with property - its origins, its justice, its future.",
            exchanges: [
                { speaker: "locke", text: "Property arises from labor mixing with nature. It is a natural right, predating any government!" },
                { speaker: "rousseau", text: "The first person who fenced land and called it 'mine' was the true founder of inequality and misery." },
                { speaker: "marx", text: "You're both right! Property did arise from labor - but now capital expropriates that labor. The expropriators must be expropriated!" }
            ],
            climax: "Natural right, original sin, or theft to be reclaimed?",
            resolution: "Property is all of these - its meaning depends on who holds it and how it was gained."
        },

        'trio_A_D_F': {
            philosophers: ["marx", "locke", "voltaire"],
            title: "Enlightenment and Revolution",
            arendtAppears: false,
            preamble: "Two Enlightenment thinkers meet their radical heir.",
            exchanges: [
                { speaker: "locke", text: "Reason shows us natural rights exist. Government must be limited to protect them." },
                { speaker: "voltaire", text: "Reason shows us superstition is absurd! Free the mind and society will follow." },
                { speaker: "marx", text: "Your reason freed the bourgeoisie - not humanity! Real enlightenment requires material transformation, not just ideas." }
            ],
            climax: "Did the Enlightenment complete itself, or did it stop halfway?",
            resolution: "Perhaps every enlightenment creates new shadows it cannot see."
        },

        'trio_A_D_G': {
            philosophers: ["marx", "locke", "mill"],
            title: "Liberty and Equality",
            arendtAppears: false,
            preamble: "The great tension of modern politics: can we have both freedom and equality?",
            exchanges: [
                { speaker: "locke", text: "Liberty comes first! Secure property rights and natural freedom - equality follows from equal rights." },
                { speaker: "mill", text: "Liberty must be protected even from majority tyranny. But we can soften inequality through reform." },
                { speaker: "marx", text: "Your 'liberty' protects the freedom of capital to exploit! True liberty requires equality of condition, not just formal rights." }
            ],
            climax: "Three visions of how freedom and equality relate.",
            resolution: "Perhaps the question is not which comes first, but how to hold both in productive tension."
        },

        'trio_A_E_F': {
            philosophers: ["marx", "rousseau", "voltaire"],
            title: "The Enlightenment's Children",
            arendtAppears: false,
            preamble: "Two who embodied the Enlightenment and one who sought to transcend it.",
            exchanges: [
                { speaker: "voltaire", text: "Progress through reason! We advance from darkness to light, from superstition to science!" },
                { speaker: "rousseau", text: "Your 'progress' makes us miserable! The savage was happier than your philosophe." },
                { speaker: "marx", text: "You both remain in the realm of ideas. Real progress requires transforming the material conditions of life!" }
            ],
            climax: "Progress, regress, or dialectical transformation?",
            resolution: "Perhaps the Enlightenment planted seeds it could not harvest."
        },

        'trio_A_E_G': {
            philosophers: ["marx", "rousseau", "mill"],
            title: "The Social Question",
            arendtAppears: false,
            preamble: "Three visions of how society should be organized for human flourishing.",
            exchanges: [
                { speaker: "rousseau", text: "The general will must guide society! Not the selfish will of all, but what is truly best for everyone." },
                { speaker: "mill", text: "Society must protect individual liberty above all. The general will can become tyranny of the majority." },
                { speaker: "marx", text: "You argue about political forms while ignoring economic reality! Who owns the means of production determines everything." }
            ],
            climax: "General will, individual liberty, or class power?",
            resolution: "Each fears a different tyranny - of the individual, of the majority, of capital."
        },

        'trio_A_F_G': {
            philosophers: ["marx", "voltaire", "mill"],
            title: "Freedom of Thought and Action",
            arendtAppears: false,
            preamble: "Three champions of freedom debate what freedom truly requires.",
            exchanges: [
                { speaker: "voltaire", text: "Freedom of thought is everything! Let ideas compete in the marketplace of reason." },
                { speaker: "mill", text: "Freedom to think AND to live as one chooses - the harm principle is the only limit." },
                { speaker: "marx", text: "Freedom to think while starving is no freedom! Material conditions must change for thought to be truly free." }
            ],
            climax: "Freedom of mind, freedom of action, freedom from want.",
            resolution: "Perhaps genuine freedom requires all three - and they support each other."
        },

        'trio_B_C_D': {
            philosophers: ["nietzsche", "hobbes", "locke"],
            title: "Human Nature Unveiled",
            arendtAppears: false,
            preamble: "Three very different views of what humans fundamentally are.",
            exchanges: [
                { speaker: "hobbes", text: "Humans are driven by fear and self-interest. Without restraint, life is war." },
                { speaker: "locke", text: "Humans are rational beings capable of recognizing natural law. We can live in peace." },
                { speaker: "nietzsche", text: "You both describe the herd! Some humans are capable of greatness - of overcoming these petty drives entirely." }
            ],
            climax: "Fearful beast, rational agent, or potential Overman?",
            resolution: "Perhaps we are all three - and which emerges depends on circumstances."
        },

        'trio_B_C_E': {
            philosophers: ["nietzsche", "hobbes", "rousseau"],
            title: "Before Civilization",
            arendtAppears: false,
            preamble: "Three portraits of humanity before society - radically incompatible.",
            exchanges: [
                { speaker: "hobbes", text: "In the state of nature, life was solitary, poor, nasty, brutish, and short!" },
                { speaker: "rousseau", text: "Nonsense! Natural man was peaceful, solitary, and content. Society corrupted him." },
                { speaker: "nietzsche", text: "You both romanticize the past - one as hell, one as paradise. The only direction is forward, toward the Overman!" }
            ],
            climax: "Hell, paradise, or irrelevant prehistory?",
            resolution: "Perhaps the 'state of nature' reveals more about the philosopher than about nature."
        },

        'trio_B_C_G': {
            philosophers: ["nietzsche", "hobbes", "mill"],
            title: "Order and Excellence",
            arendtAppears: false,
            preamble: "Security versus greatness versus individual flourishing.",
            exchanges: [
                { speaker: "hobbes", text: "Order is the precondition of everything! Without security, no civilization, no excellence." },
                { speaker: "nietzsche", text: "Your order is a cage for mediocrity! Great individuals must break free of the herd's constraints." },
                { speaker: "mill", text: "Order that crushes individuality defeats its purpose. We need enough security for individuals to flourish, no more." }
            ],
            climax: "Total security, radical freedom, or the careful balance?",
            resolution: "Perhaps the question is not how much order, but what kind - order that enables or order that constrains."
        },

        'trio_B_D_E': {
            philosophers: ["nietzsche", "locke", "rousseau"],
            title: "The Authentic Self",
            arendtAppears: false,
            preamble: "Three seekers of authenticity who found very different answers.",
            exchanges: [
                { speaker: "locke", text: "The self is defined by continuity of consciousness and memory. Reason reveals who we truly are." },
                { speaker: "rousseau", text: "The true self lies beneath social masks. Strip away civilization and find natural goodness." },
                { speaker: "nietzsche", text: "There is no 'true self' to find! You must CREATE yourself - become who you are through will!" }
            ],
            climax: "Discovered through reason, uncovered beneath society, or created through will?",
            resolution: "Perhaps the self is all of these - found, revealed, and made simultaneously."
        },

        'trio_B_D_F': {
            philosophers: ["nietzsche", "locke", "voltaire"],
            title: "Reason and Its Limits",
            arendtAppears: false,
            preamble: "Two champions of reason meet their great critic.",
            exchanges: [
                { speaker: "locke", text: "Reason is the candle God set up in us. It reveals natural law and guides moral life." },
                { speaker: "voltaire", text: "Reason demolishes superstition! It is humanity's greatest weapon against tyranny and ignorance." },
                { speaker: "nietzsche", text: "Your Reason is a new idol, a new god! You've killed the old gods only to worship logic. I philosophize with a hammer!" }
            ],
            climax: "Divine gift, liberating weapon, or another prison?",
            resolution: "Perhaps reason is a tool - and every tool can become a cage if we forget we're holding it."
        },

        'trio_B_D_G': {
            philosophers: ["nietzsche", "locke", "mill"],
            title: "Individual and Society",
            arendtAppears: false,
            preamble: "Three defenders of the individual - with very different defenses.",
            exchanges: [
                { speaker: "locke", text: "Individuals have natural rights that society exists to protect. Government requires consent." },
                { speaker: "mill", text: "Individual liberty is the engine of progress. Diverse experiments in living benefit everyone." },
                { speaker: "nietzsche", text: "You both want to protect the individual FROM society. I want individuals who TRANSCEND it - who create new values!" }
            ],
            climax: "Protected, enabled, or liberated from society entirely?",
            resolution: "Perhaps the individual needs all three: protection, space to experiment, and the courage to create."
        },

        'trio_B_E_F': {
            philosophers: ["nietzsche", "rousseau", "voltaire"],
            title: "Against Civilization",
            arendtAppears: false,
            preamble: "Three critics of their own culture - attacking from opposite directions.",
            exchanges: [
                { speaker: "voltaire", text: "Civilization needs reform, not rejection! Crush superstition but keep progress." },
                { speaker: "rousseau", text: "Reform is not enough! Civilization itself corrupts. We must recover natural virtue." },
                { speaker: "nietzsche", text: "You both cling to 'virtue'! I say: beyond good and evil. Create new values, don't recover old ones." }
            ],
            climax: "Reform, return, or radical creation?",
            resolution: "Perhaps civilization is like a fire - useful, dangerous, and impossible to simply extinguish."
        },

        'trio_B_E_G': {
            philosophers: ["nietzsche", "rousseau", "mill"],
            title: "Happiness and Greatness",
            arendtAppears: false,
            preamble: "Is the goal of life happiness or something more demanding?",
            exchanges: [
                { speaker: "mill", text: "The greatest happiness for the greatest number - this is the foundation of ethics." },
                { speaker: "rousseau", text: "Natural man was happy in his simplicity. Your complex calculations miss the point." },
                { speaker: "nietzsche", text: "Happiness! The goal of English shopkeepers! What of greatness, tragedy, the heights and depths of existence?" }
            ],
            climax: "Calculated happiness, natural contentment, or sublime achievement?",
            resolution: "Perhaps different souls need different aims - and forcing one path on all is the real tyranny."
        },

        'trio_B_F_G': {
            philosophers: ["nietzsche", "voltaire", "mill"],
            title: "Free Spirits",
            arendtAppears: false,
            preamble: "Three advocates of intellectual freedom - with conflicting visions of what freedom means.",
            exchanges: [
                { speaker: "voltaire", text: "Freedom to think and speak! Crush superstition with wit and let reason reign." },
                { speaker: "mill", text: "Freedom to think, speak, AND live differently. No harm to others - otherwise, full liberty." },
                { speaker: "nietzsche", text: "Freedom FROM your 'reason' and 'harm principle'! The free spirit creates values, not follows rules." }
            ],
            climax: "Freedom of thought, freedom of action, freedom to create?",
            resolution: "Perhaps these are stages: first freedom from superstition, then from interference, finally from all external standards."
        },

        'trio_C_D_G': {
            philosophers: ["hobbes", "locke", "mill"],
            title: "The Liberal Tradition",
            arendtAppears: false,
            preamble: "From absolutism through natural rights to utilitarianism - the evolution of liberalism.",
            exchanges: [
                { speaker: "hobbes", text: "I taught that authority must be absolute - but I also taught that it exists for the people's benefit." },
                { speaker: "locke", text: "I took Thomas's insight further: government exists ONLY to protect natural rights. Beyond that, tyranny." },
                { speaker: "mill", text: "I refined John's vision: the harm principle. Maximum liberty, minimum interference, for the flourishing of all." }
            ],
            climax: "A tradition in dialogue with itself across centuries.",
            resolution: "Perhaps liberalism advances not by rejecting the past but by learning from its excesses."
        },

        'trio_C_E_F': {
            philosophers: ["hobbes", "rousseau", "voltaire"],
            title: "Fear, Nature, and Wit",
            arendtAppears: false,
            preamble: "Three very different temperaments face the human condition.",
            exchanges: [
                { speaker: "hobbes", text: "Fear is the foundation of wisdom. It drove us from chaos into commonwealth." },
                { speaker: "rousseau", text: "Fear is the fruit of civilization! Natural man knew no such terror - only simple needs and their satisfaction." },
                { speaker: "voltaire", text: "Fear? I laugh at it! Mock tyrants, ridicule superstition, and fear loses its power." }
            ],
            climax: "Accept fear, escape it, or laugh it away?",
            resolution: "Perhaps each response has its place: fear keeps us prudent, nature reminds us of alternatives, wit keeps us sane."
        },

        'trio_C_E_G': {
            philosophers: ["hobbes", "rousseau", "mill"],
            title: "Order, Nature, Freedom",
            arendtAppears: false,
            preamble: "Three fundamental orientations toward political life collide.",
            exchanges: [
                { speaker: "hobbes", text: "Order is the precondition of everything else. Without the sovereign, no rights, no nature, no freedom." },
                { speaker: "rousseau", text: "Order bought with chains is slavery! Better the freedom of nature than your comfortable prison." },
                { speaker: "mill", text: "Both of you go too far. We need order that ENABLES freedom, not order for its own sake nor freedom without stability." }
            ],
            climax: "Order first, freedom first, or the delicate balance?",
            resolution: "Mill offers synthesis, but perhaps the tension itself is productive - order and freedom each checking the other."
        },

        'trio_C_F_G': {
            philosophers: ["hobbes", "voltaire", "mill"],
            title: "Power and Progress",
            arendtAppears: false,
            preamble: "The authoritarian, the satirist, and the reformer debate the path forward.",
            exchanges: [
                { speaker: "hobbes", text: "Progress requires order! Without stable authority, there can be no arts, no sciences, no improvement." },
                { speaker: "voltaire", text: "Progress requires freedom to criticize! Mock the powerful, question everything, and humanity advances." },
                { speaker: "mill", text: "Progress requires both: stability enough for long-term thinking, freedom enough for experiments in living." }
            ],
            climax: "Order enables progress, criticism enables progress, balance enables progress.",
            resolution: "Perhaps progress is not a straight line but a dialogue between stability and change."
        }
    },

    // ========================================
    // FOUR-NOTE GRAND SYNTHESES (35 quartets)
    // ========================================
    fourNote: {
        'quartet_A_B_C_D': {
            philosophers: ["marx", "nietzsche", "hobbes", "locke"],
            title: "The Faces of Power",
            arendtAppears: true,
            preamble: "Four philosophers who obsessed over power - and meant four entirely different things by it.",
            movements: [
                {
                    theme: "What Is Power?",
                    exchanges: [
                        { speaker: "hobbes", text: "Power is means. The present means to a future good - and the surest of these is the sword held by one hand, so that no other hand dares move." },
                        { speaker: "locke", text: "A loan, Thomas, not a possession. Power is held in trust from the governed - and what is lent on conditions can be called back." },
                        { speaker: "marx", text: "You both describe the ornaments. Power is who owns the mill, the field, the printing press. The sword and the trust alike report to the ledger." },
                        { speaker: "nietzsche", text: "Swords! Ledgers! You mistake power's furniture for power itself. It is the force in every living thing that would grow. Most of you have simply grown crooked." }
                    ]
                },
                {
                    theme: "Who May Hold It?",
                    exchanges: [
                        { speaker: "locke", text: "Whoever the governed consent to - for exactly as long as they consent." },
                        { speaker: "hobbes", text: "Consent given once, John, and not retrievable - or it is no covenant at all, merely a mood." },
                        { speaker: "nietzsche", text: "You both assume power is given. It is taken - by whoever can carry its weight without lying to himself about what he carries." },
                        { speaker: "marx", text: "It is neither given nor taken by individuals. It is held by a class, until history transfers the deed." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "A fifth voice, quiet and exact, from the century that tested every theory in this room.",
                line: "You all confuse power with violence. Power exists only when people act together; it vanishes the moment they scatter. Violence is what rulers reach for when power has already abandoned them. By that measure, gentlemen - the sword, the trust, the ledger, the will - you have been discussing weakness all evening."
            },
            finale: "Four definitions on the table, and a witness who measured each against a century of rubble.",
            resolution: "Power is not a thing to be seized but a capacity to be kept alive - it lasts exactly as long as people speak and act together, and not one moment longer."
        },

        'quartet_A_C_D_G': {
            philosophers: ["marx", "hobbes", "locke", "mill"],
            title: "The State Question",
            arendtAppears: true,
            preamble: "Savior, trustee, night-watchman, hired guard - four verdicts on the state, and a witness who saw one claim to be everything.",
            movements: [
                {
                    theme: "What Is It For?",
                    exchanges: [
                        { speaker: "hobbes", text: "For peace, and nothing grander. I watched England butcher itself over who should hold the sword - eleven years, one king the shorter. The state exists so that question is never asked twice." },
                        { speaker: "locke", text: "A trustee, Thomas, not an owner. We lend it power to guard life, liberty, and estate - and a trustee caught robbing the house may be dismissed by the household." },
                        { speaker: "mill", text: "And even the faithful trustee may smother, John. A state that protects everything soon presumes to improve everyone. Its one warrant is preventing harm - past that, silence." },
                        { speaker: "marx", text: "Gentlemen, you audit the night-watchman and never ask who hired him. Your state is the executive committee of the owning class - read the ledger, not the charter." }
                    ]
                },
                {
                    theme: "Who Guards the Guardian?",
                    exchanges: [
                        { speaker: "locke", text: "When the trustee turns thief, the people appeal to heaven - dissolve the government and found it anew. Revolution, soberly kept in reserve, is the lock on the strongbox." },
                        { speaker: "hobbes", text: "A lock that blows up the house, John. Teach men they may judge the sovereign, and every tax becomes tyranny, every malcontent a one-man supreme court. I buried neighbors over that doctrine." },
                        { speaker: "marx", text: "You are both wrong about the guardian: he cannot be watched, only retired. When class dissolves, the state does not fall - it withers, like an organ with nothing left to do." },
                        { speaker: "mill", text: "Forgive me, Karl, but I fear the guardian nobody thinks to watch: the majority itself. A state can be perfectly popular and still press every soul in it into the same shape." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "The air goes still. A woman who watched a state promise everything takes the empty chair.",
                line: "You debate how much state is needed. I studied one that answered: all of it. Totalitarianism is not the state failing - it is the state perfected, filling every space where two people might speak freely. Judge your states by the rooms they cannot enter."
            },
            finale: "Four blueprints on the table - and a witness marking, on each of them, the rooms without doors.",
            resolution: "The chord hangs suspended, and rightly: the state is a question each generation must reopen. The only state to fear is the one that considers itself answered."
        },

        'quartet_A_B_C_E': {
            philosophers: ["marx", "nietzsche", "hobbes", "rousseau"],
            title: "The Radical Quartet",
            arendtAppears: true,
            preamble: "Four demolition men of comfortable opinion convene to decide what a human being is. The specimen declines to hold still.",
            movements: [
                {
                    theme: "What Are We?",
                    exchanges: [
                        { speaker: "hobbes", text: "Wolves, gentlemen - wolves in bought clothing. I watched the tailoring come off in 1642. Man is an appetite with a horizon, and civilization is the muzzle he rents by the year." },
                        { speaker: "rousseau", text: "You met the wolf and never asked who bred him, Thomas! Natural man wanted a meal, a nap, and a little pity for his neighbor. It took markets, muskets, and men like you to teach him arithmetic with teeth." },
                        { speaker: "marx", text: "Wolves, lambs - a barnyard, when the question is a workshop! Man is what his labor makes him, gentlemen. Show me the tools of an epoch and I will draw you its soul. Jean-Jacques, yours was drawn by a fence post." },
                        { speaker: "nietzsche", text: "*softly, delighted* And mine by a hammer. You are all correct - that is the tragedy. Beast, innocent, worker: inventories of what man has been. He is a bridge, gentlemen, not an exhibit. The interesting question is what crosses." }
                    ]
                },
                {
                    theme: "Then What Must Be Done?",
                    exchanges: [
                        { speaker: "rousseau", text: "Undo it, then! Not backward - I never preached the woods, whatever Voltaire tells his dinner parties - but forward, to a compact where no man wears another. I want every link of the chain examined in daylight." },
                        { speaker: "hobbes", text: "Examined by whom, Jean-Jacques? Loosen the links and you will not meet natural pity - you will meet the year I fled to Paris. Keep the muzzle. Polish it, if sentiment requires." },
                        { speaker: "marx", text: "The muzzle is not the problem, Thomas - the kennel's owner is. Change who owns the yard and your wolf question dissolves: men were never wolves, only starved into the impression of them." },
                        { speaker: "nietzsche", text: "And fed into the impression of sheep! Karl, your paradise smells of the same stable. I ask for the one creature none of your systems can budget: a man neither kept nor keeper. Let him occur - THEN we shall learn what we are." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "The tape hiss thins to a silence with the texture of a roll call. A woman who saw the human question answered by force is standing among them.",
                line: "You ask what man is. I studied a regime that believed it knew, and set about finishing him - human nature as raw material, the camps as the workshop. It proved only this: everything can be taken from a person except the fact of having been born a beginning. You are not finished, gentlemen. No one is entitled to finish you."
            },
            finale: "Four definitions set down their tools. In the quiet, the question stands up - unfinished, and breathing.",
            resolution: "No triad forms; the notes agree only to keep arguing in tune. Fitting: a creature that could be settled by definition would not keep producing definers. The open question is the species' signature."
        },

        'quartet_C_D_E_F': {
            philosophers: ["hobbes", "locke", "rousseau", "voltaire"],
            title: "The Enlightenment Quartet",
            arendtAppears: false,
            preamble: "Four midwives at modernity's birth, disagreeing about the child, the mother, and whether to congratulate anyone.",
            movements: [
                {
                    theme: "On Reason",
                    exchanges: [
                        { speaker: "voltaire", text: "*raising his glass to the light* Reason, gentlemen - the one candle that never lit a pyre. I carried it into every cathedral in Europe and watched the bats evacuate. Trust it." },
                        { speaker: "rousseau", text: "Trust it! Reason drafted the lettres de cachet, Monsieur - your own arrest warrants were beautifully argued. It is a lamp, and it will light whatever cellar its owner prefers. The heart must hold it, or the jailer will." },
                        { speaker: "hobbes", text: "The heart! Reason is reckoning - addition and subtraction of consequences, nothing loftier. In the war I watched both armies reckon impeccably. What was wanting was not logic but a sovereign to make one sum final." },
                        { speaker: "locke", text: "And yet here we stand, Thomas, four men correcting each other without a sword on the table. Reason well consulted is exactly this - slow, public, revisable. I grant the candle flickers. I have never once seen the sword read." }
                    ]
                },
                {
                    theme: "On Progress",
                    exchanges: [
                        { speaker: "voltaire", text: "Progress, then. We inoculate against smallpox; we no longer burn widows' cats, or, with some exceptions, their owners. Each generation laughs at more of its grandfathers' terrors. I call that a direction." },
                        { speaker: "rousseau", text: "Each generation also invents refinements of misery its grandfathers could not have afforded! You count the terrors retired, Monsieur, never the appetites hired. Your polished age is a debtor's ball - dancing, and owned." },
                        { speaker: "hobbes", text: "You are both measuring the wallpaper. The house is unchanged: fear, appetite, and the sword that holds them in ranks. Improve the furnishings all you like - the tenant does not change." },
                        { speaker: "locke", text: "Then why publish, Thomas? A man who thought readers unimprovable would spare himself the printing costs. Every book on this shelf is a wager that the tenant learns - and gentlemen, all four of us are in print." }
                    ]
                }
            ],
            finale: "Four quills poised over one blank continent called the future - each certain the others are writing it wrong.",
            resolution: "No common key - the Enlightenment never had one. It was not a doctrine but a quarrel conducted in daylight, and its heirs inherit the daylight, not the conclusions."
        },

        'quartet_D_E_F_G': {
            philosophers: ["locke", "rousseau", "voltaire", "mill"],
            title: "Democratic Foundations",
            arendtAppears: true,
            preamble: "Consent, will, wit, and dissent: four load-bearing walls for a house nobody has finished building.",
            movements: [
                {
                    theme: "What Makes Democracy?",
                    exchanges: [
                        { speaker: "locke", text: "Consent, gentlemen - it is not mysterious. Power is a loan from the governed: recorded, conditional, and recallable. Democracy is simply the bookkeeping done honestly." },
                        { speaker: "rousseau", text: "Bookkeeping! John, a ledger of private wants is exactly what democracy must overcome. The general will is not the sum of appetites polled - it is the people asking one question: what is best for US? Count souls, not signatures." },
                        { speaker: "voltaire", text: "And who counts, Jean-Jacques? I have seen 'the voice of the people' hired by breakfast and unanimous by noon. Democracy requires citizens who can read, doubt, and laugh at the winning side - preferably in that order." },
                        { speaker: "mill", text: "You are all describing the majority, forgive me, and democracy's character is decided elsewhere - at the edge. Any government can gratify fifty-one percent. The democratic question is what happens, that evening, to the man it outvoted." }
                    ]
                },
                {
                    theme: "How It Dies",
                    exchanges: [
                        { speaker: "voltaire", text: "Now, practically: how is the house lost? In my experience, to boredom. The citizens tire of judging and subcontract it - first to priests, then to ministers, at last to whichever voice is loudest at dinner." },
                        { speaker: "locke", text: "Or it is lost lawfully, Monsieur - the cruelest route. Every clause observed, every election held, while the trust is quietly rewritten by its trustee. Dissolution can arrive with all the seals intact." },
                        { speaker: "rousseau", text: "It dies earlier than that, gentlemen - the day citizens say 'the state's affairs' instead of 'our affairs.' Once men would rather pay a representative than attend, the general will is already a widow." },
                        { speaker: "mill", text: "And sometimes, I am sorry to report, it dies of contentment. A people can vote itself a comfortable silence - no censor required. When no one dissents, democracy has not been completed. It has been concluded." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "The stage light dims to the gray of newsreel. A woman who watched republics die with their constitutions in force takes the empty chair.",
                line: "I can add a fact, gentlemen. The regimes that ended democracy in my century did not begin by closing parliaments. They began by making action feel useless - by turning citizens into spectators of their own affairs. Democracy is not an arrangement of institutions. It is the experience of acting together, and it exists only while that experience is renewed."
            },
            finale: "Four foundations, and a warning laid across them like a level: the people's house stands only while the people are in it.",
            resolution: "No chord underwrites it - democracy has no tonic, only voices staying in tune by listening. It is not a possession but a practice, relearned every generation or lost by heart."
        },

        'quartet_A_D_F_G': {
            philosophers: ["marx", "locke", "voltaire", "mill"],
            title: "Liberty vs. Equality",
            arendtAppears: true,
            preamble: "The two promises every revolution makes and no republic has kept in full. Four men divide the estate.",
            movements: [
                {
                    theme: "The Ancient Quarrel",
                    exchanges: [
                        { speaker: "locke", text: "Let us define before we duel. Men are equal in right - none born saddled, none born spurred. From that, liberty follows: each disposes of his own labor and its fruits. Equalize the fruits by force and you have unsaddled no one. You have changed riders." },
                        { speaker: "marx", text: "How generous, John - equal rights for the man who owns the field and the man who owns his hunger! Your equality ends at the property line, which is to say, where it might cost something. Between equal rights, force decides. I wrote that. Your century underlined it." },
                        { speaker: "voltaire", text: "Equality of condition, Karl? I have dined with peasants and with kings, and the conversation was unequal in both directions. Make men equal before the law and before the critic - after that, let them climb, fall, and amuse." },
                        { speaker: "mill", text: "And yet, Monsieur, a boy who enters the mill at six is not free to climb, however equal your statutes. I say this reluctantly, loving liberty above all things: freedom without the means of exercise is a title without an estate." }
                    ]
                },
                {
                    theme: "The Price of Each",
                    exchanges: [
                        { speaker: "marx", text: "Then price it honestly, John Stuart. Liberal liberty was purchased in installments - enclosure, colony, the twelve-hour shift. I do not oppose freedom. I oppose the bill being sent, forever, to the same address." },
                        { speaker: "locke", text: "And your remedy, Karl, appoints a magistrate over every barn and bushel. To distribute all things, the state must first hold all things - and I know of no trustee in the historical record improved by holding everything." },
                        { speaker: "voltaire", text: "There is the trap, gentlemen: to free men, level; to level, empower; and power, once fed, dines regularly. I would laugh, but the joke has a garrison." },
                        { speaker: "mill", text: "Then we hold the question open on purpose - a little leveling, watched closely; a liberty, audited for who can actually use it. It is not a triumph, I grant. But between the field and the barracks, an honest ledger may be the only free ground." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "A chill of archives enters the room. A woman who watched liberty and equality set against each other, to the ruin of both, takes off her gloves.",
                line: "You treat them as rivals for one throne. I saw what follows when either wins outright: liberty without equality became a market with exits for the few; equality without liberty, a barracks with rations for all. They are not competing answers. They are the two conditions of politics - equals, in freedom, acting together - and neither survives the other's funeral."
            },
            finale: "The scale trembles between two weights and will not settle - and no one in the room dares press it.",
            resolution: "A suspended chord: neither note yields, and the ear learns to love the tension. Liberty and equality are not to be reconciled but held - and the holding is called a republic."
        },

        'quartet_A_B_C_G': {
            philosophers: ["marx", "nietzsche", "hobbes", "mill"],
            title: "Power's Shadows",
            arendtAppears: true,
            preamble: "Three theories of power at full volume, one man asking about the exits - and a witness who has seen the doors welded shut.",
            movements: [
                {
                    theme: "Power Unbound",
                    exchanges: [
                        { speaker: "hobbes", text: "Power divided is war on an installment plan, gentlemen. I would sooner arm one Leviathan than referee ten thousand duels. Absolute and undivided - the ledger of the civil war explains my arithmetic." },
                        { speaker: "marx", text: "Your Leviathan has an employer, Thomas - check whose seal is on its pay. State power is class power in ceremonial dress. Seize it once, openly, for the class that has nothing, and it can at last be retired." },
                        { speaker: "nietzsche", text: "*from the organ bench* Retired! Karl, power is not a post to be filled or vacated - it is the pulse of life itself. Your dictatorship of the proletariat is will to power in a work shirt, denying its own appetite. At least Thomas admits he is building an idol." },
                        { speaker: "mill", text: "Gentlemen, forgive me, but you are auctioning a thing none of you should own. Power absolute, power seized, power exalted - I have one dull question for all three: when it errs, who may say so aloud, and what happens to him that evening?" }
                    ]
                },
                {
                    theme: "The Auditor's Question",
                    exchanges: [
                        { speaker: "nietzsche", text: "There speaks the auditor of greatness! John Stuart, your harm principle is a railing bolted around everything interesting. A power that must apologize hourly will never build, never overflow - it will file." },
                        { speaker: "hobbes", text: "For once the German and I share a pew. Your limited sovereign, Mr. Mill, is a sword sworn to consult its scabbard. The first plague, the first invasion, and your checks become the enemy's calendar." },
                        { speaker: "marx", text: "And I will say the quiet part: your question protects the questioner's class, John. 'Who may object?' means 'who may own a newspaper.' Liberty of criticism, without bread, audits nothing." },
                        { speaker: "mill", text: "Then I answer all three. Friedrich: power that cannot hear 'no' builds only monuments to its deafness. Thomas: emergencies end; emergency powers, I observe, do not. Karl: give every man bread AND a printing press - but heaven help us if one office issues both." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "The lamps gutter as if the room had grown suddenly larger, and colder. A woman who has inventoried absolute power steps out of the dark.",
                line: "I studied the regime your three theories, braided, made possible - sovereignty without limit, history with a license, greatness beyond good and evil. It did not merely abuse power; it abolished the plural world where power lives. Terror is not power's excess, gentlemen. It is power's corpse, still moving."
            },
            finale: "Three grand theories stand accused by one dull question - and the question is the only thing left standing.",
            resolution: "No triad, no tonic - four notes refusing a common root, in a debate where a common root is the danger. Power kept plural stays power; perfected, it becomes terror. The dissonance is the safeguard."
        },

        'quartet_A_D_E_G': {
            philosophers: ["locke", "rousseau", "mill", "marx"],
            title: "The Equality Dilemma",
            arendtAppears: false,
            preamble: "Four egalitarians open the crate marked EQUALITY and find four different machines inside.",
            movements: [
                {
                    theme: "Equal in What?",
                    exchanges: [
                        { speaker: "locke", text: "Equal in right, gentlemen - that far and no further. No man is born with a saddle on his back, none booted and spurred to ride him. But equal title to run the race is not equal claim to the prize." },
                        { speaker: "rousseau", text: "How tidy, John - equality declared at the starting line of a course your class surveyed! I measured the distance between 'equal in right' and the beggar at the château gate. Unequal means make a mockery of equal titles, and the law arrives precisely to notarize the mockery." },
                        { speaker: "mill", text: "I would only add - forgive me, Jean-Jacques, you were mid-thunder - a homelier measure: opportunity. Open the schools, the franchise, the professions - to women too, gentlemen, do not look away - and see what the race reveals once everyone is permitted shoes." },
                        { speaker: "marx", text: "Shoes! You propose to equalize runners while one man owns the track. Bourgeois equality is exchange between owners - equal as buyer and seller of labor are equal, with hunger holding the seller's coat. From each by ability, to each by need. Everything else is heraldry." }
                    ]
                },
                {
                    theme: "The Price",
                    exchanges: [
                        { speaker: "locke", text: "Then reckon the cost of your 'need,' Karl. Who assesses it? An office. Who staffs the office? Men. And men empowered to assign all bread have never yet, in the record, remained mere clerks of need." },
                        { speaker: "marx", text: "The record! Your record begins at enclosure and files everything before it under prehistory. Yes, the transition has clerks - your revolution had muskets and a stock exchange. I decline lectures on cost from the ledger's beneficiaries." },
                        { speaker: "rousseau", text: "You are both haggling over the patient's coffin. No republic survives where one man can buy another - and none where any man must sell himself. Between those two lines, gentlemen, THERE is equality. I ask nothing more and will burn for nothing less." },
                        { speaker: "mill", text: "Then may I record the agreement we have brushed against? Jean-Jacques has drawn two lines, and each of you patrols one. Perhaps equality is not a condition to be achieved but a corridor to be kept - and the keeping, I suspect, is permanent." }
                    ]
                }
            ],
            finale: "Four machines assembled into one engine that runs only while someone is arguing over it.",
            resolution: "The chord suspends and holds. Equality is not a destination but a bearing: a floor no one sinks beneath, a height no one buys above - and the standing argument that keeps both lines drawn."
        },

        'quartet_A_B_C_F': {
            philosophers: ["marx", "nietzsche", "hobbes", "voltaire"],
            title: "Power, Will, and Wit",
            arendtAppears: false,
            preamble: "Four men who never knelt compare notes on thrones - and stumble, mildly appalled, into harmony.",
            movements: [
                {
                    theme: "The Costume of Authority",
                    exchanges: [
                        { speaker: "hobbes", text: "Let us be candid, as none of us can be hanged twice. Authority is manufactured - I said so plainly. The Leviathan is an artificial man, made by covenant and kept by awe. I merely insist the manufacture is necessary." },
                        { speaker: "voltaire", text: "Necessary, perhaps - but Thomas, the tailoring! Crowns, croziers, Latin at the correct moments. I spent a lifetime pulling one thread, the divine one, to see how much unraveled. Answer: all of it, given ink and a good printer." },
                        { speaker: "marx", text: "You pulled the thread and left the loom, Monsieur. Majesty is manufactured, yes - in a real factory, with real owners. The ruling ideas of every age are the ideas of its ruling class; the crown is the ledger wearing velvet." },
                        { speaker: "nietzsche", text: "How you all delight me tonight! Idols hollow, thrones tailored, ideas invoiced - agreed, agreed, agreed. Now the question you are avoiding: when every costume is confiscated, who still commands? Because SOMETHING will. Reverence abhors a vacuum." }
                    ]
                },
                {
                    theme: "After the Unmasking",
                    exchanges: [
                        { speaker: "voltaire", text: "Something indeed, Friedrich - I nominate laughter. A society that can laugh at its masters at close range has a constitution no lawyer can repeal. My little pamphlets were its case law." },
                        { speaker: "hobbes", text: "And I nominate fear, honestly worn. Men obeyed before they read, Monsieur. Strip every costume and the sword remains - the one argument that requires no belief, only eyesight." },
                        { speaker: "marx", text: "Both nominations fail the same audit: laughter and fear each leave the warehouse under the old management. Authority ends when its material base ends - expropriate the expropriators, and the costumes hang in a museum, labeled." },
                        { speaker: "nietzsche", text: "A museum I would pay to enter! But hear the miracle, gentlemen: four men, no two worshipping the same thing, and not one believer in thrones among us. The unmasking is COMPLETE in this room. What remains is what we make of ourselves - and that, friends, no sovereign ever issued." }
                    ]
                }
            ],
            finale: "Four lifelong unbelievers look around the room and find, for one bar, no one to overthrow.",
            resolution: "F major, of all things - a plain, sunlit chord from the four least reverent men on the tapes. Genuine accord: no throne is owed awe it cannot earn in the open. They will quarrel forever over what earns it."
        },

        'quartet_A_B_D_E': {
            philosophers: ["marx", "nietzsche", "locke", "rousseau"],
            title: "Human Nature Disputed",
            arendtAppears: false,
            preamble: "Blank page, lost Eden, social product, rough draft: four theories of what a person is made of, none holding still.",
            movements: [
                {
                    theme: "The Material",
                    exchanges: [
                        { speaker: "locke", text: "Begin where the evidence begins: the mind arrives a white paper, void of characters. Everything after - vice, virtue, the taste for tyranny - is written by experience. I offer this as hope, gentlemen. What is written can be written better." },
                        { speaker: "rousseau", text: "Not blank, John - GOOD. The child feels pity before he can spell it; I watched it, I did not deduce it. Your white paper flatters every schoolmaster in Europe: it hands them the pen. Nature wrote first, and everything since is marginalia by fools." },
                        { speaker: "marx", text: "You are both examining the page and ignoring the paper mill. Man is no abstraction squatting outside the world - he is the ensemble of his social relations. Change what men do together and you change what they are. The pen, Jean-Jacques, is called production." },
                        { speaker: "nietzsche", text: "Scribes, all of you! Written on by teachers, by Eden, by the economy - always PASSIVE, this creature of yours. I know a hand that writes itself, revises itself, crosses out its own commandments. Rare, I grant. But one specimen ruins all three theories, and mine looks back from the mirror - on his better mornings." }
                    ]
                },
                {
                    theme: "The Revision",
                    exchanges: [
                        { speaker: "rousseau", text: "Then revise us, Friedrich - toward what? Every 'improvement' I have witnessed made men cleverer and lonelier in equal measure. Before you hand mankind another pen, ask why he weeps more in cities than he ever did under trees." },
                        { speaker: "locke", text: "Because under the trees, Jean-Jacques, no one recorded the weeping. But I accept the burden: if experience writes us, the whole quarrel of politics is over who arranges the experiences. Tyranny is a curriculum. So is liberty." },
                        { speaker: "marx", text: "At last, John - a materialist by accident! Yes: the curriculum has owners. The self you call natural, the goodness Jean-Jacques mourns, the greatness Friedrich breeds for - each is a crop, and the question is always who holds the field." },
                        { speaker: "nietzsche", text: "And still none of you will say it: there is no final draft. No Eden behind, no communism ahead, no completed gentleman - man is the animal whose nature is to exceed its nature. You all want the manuscript finished. I want margins, forever." }
                    ]
                }
            ],
            finale: "The manuscript lies open between them, corrections in four hands - and the ink, obligingly, still wet.",
            resolution: "Suspended, unresolved - correctly. A creature still being written cannot be summarized, and every theory is another hand reaching for the pen. The insight is the unfinished page."
        },

        'quartet_A_B_D_F': {
            philosophers: ["marx", "nietzsche", "locke", "voltaire"],
            title: "Against the Old Order",
            arendtAppears: false,
            preamble: "Four arsonists of the old world share a single match - and eye each other's kindling.",
            movements: [
                {
                    theme: "What Must Burn",
                    exchanges: [
                        { speaker: "voltaire", text: "Gentlemen, to business: écrasez l'infâme. The stake, the rack, the miracle-mongers who bless both - superstition armed is the oldest tyranny, and ridicule the cheapest torch. I hold receipts from three kingdoms." },
                        { speaker: "locke", text: "I would burn less and evict more, Monsieur. Divine right is the tenant to remove: no king holds title from heaven, only from consent. Serve the notice lawfully - my countrymen tried the alternative, and the fire spread to the deeds." },
                        { speaker: "marx", text: "Notices! Torches! You are both redecorating. Priest and king are clerks of an older firm - property in its present form. Burn the church, evict the crown, and capital will hire new chaplains by Michaelmas. The base, gentlemen. Burn the base." },
                        { speaker: "nietzsche", text: "And who audits YOUR fire, Karl? I smell incense in it - the last shall be first, judgment day with committees. You would burn the church and keep its morality: the true infamy! My hammer goes deeper - good and evil themselves. Sound them. Hollow, both." }
                    ]
                },
                {
                    theme: "What Must Be Spared",
                    exchanges: [
                        { speaker: "locke", text: "Then let each man name what the others may not touch. I claim the law - not its wigs, its habit of binding the strong. Burn that, and every fire afterward burns unsupervised." },
                        { speaker: "voltaire", text: "I claim tolerance - the one flower that grew in all this ash. Friedrich, your hammer makes no exceptions, and men without exceptions frighten me more than bishops do." },
                        { speaker: "marx", text: "Keep your law and your tolerance - I claim the fruits. The machines, the science, the abundance capital built despite itself: the estate is not to be burned, gentlemen, but inherited. By everyone." },
                        { speaker: "nietzsche", text: "How prudent the arsonists become at midnight! Very well: I claim the flame itself - the right to question even your law, your tolerance, your inheritance. Guard your relics. But the man who tells me 'this far and no further' has founded the next church." }
                    ]
                }
            ],
            finale: "Four fires banked for the night, four sentries who do not sleep - each watching the others' matches.",
            resolution: "A half-diminished chord: truce, with the ground still smoking. They agree the old order earned its fire - and each keeps a bucket of water ready, labeled with the other three names."
        },

        'quartet_A_B_D_G': {
            philosophers: ["marx", "nietzsche", "locke", "mill"],
            title: "The Individual Question",
            arendtAppears: false,
            preamble: "Is the individual a right, an experiment, a summit, or a fiction? Four answers - and an unexpected handshake.",
            movements: [
                {
                    theme: "What Is the Individual?",
                    exchanges: [
                        { speaker: "locke", text: "A person, gentlemen, is a forensic term - a continuity of consciousness that owns its acts, therefore its labor, therefore rights no assembly issued and none may repeal. The individual is where the law runs out of jurisdiction." },
                        { speaker: "mill", text: "And where the future comes from, if I may build on that. Every custom your law protects began as one person's eccentricity, probably ridiculed. Genius breathes only in an atmosphere of freedom - the individual is not merely to be spared, John. He is to be cultivated." },
                        { speaker: "nietzsche", text: "Cultivated - like asparagus! You both defend the individual as a UNIT: one each, rights included, kindly do not fold. I speak of the individual as an achievement - the man who becomes what he is. Most of what walks about calling itself 'I,' gentlemen, is an echo with a hat." },
                        { speaker: "marx", text: "An echo with a wage, Friedrich. Your sovereign self, John, your eccentric, your Overman - show me one who eats without a thousand hands he never sees. 'The individual' was invented rather recently, by men with property to explain. I have read the invoice." }
                    ]
                },
                {
                    theme: "The Concession Ledger",
                    exchanges: [
                        { speaker: "mill", text: "Then let me attempt honest bookkeeping. Karl is right that my free man arrives pre-assembled by society - I have written myself that character is formed by circumstances. But formed is not finished. The formed man turns and re-forms the former. That turning is the individual, and it is real." },
                        { speaker: "nietzsche", text: "*grudging, amused* And I will enter this: the self-creator does not create from nothing - he is his ancestors, his diet, his century, in revolt against themselves. Even my Overman needs a herd to overcome. Preferably nearby, and audible." },
                        { speaker: "marx", text: "Then take my entry, and mark the date: men make their own history - I wrote it - not under conditions of their choosing, but they MAKE it. The relations are the stage. I never said the play performs itself." },
                        { speaker: "locke", text: "Why, gentlemen - audited from four directions, the account balances. Society all the way down, and yet somewhere in it, something that says no and means it. Whatever that is: my law protects it, John Stuart schools it, Friedrich sharpens it, and Karl - Karl feeds it." }
                    ]
                }
            ],
            finale: "Four skeptics discover they have been guarding the same small flame from four different winds.",
            resolution: "G major with an added ninth - accord, plus one bright unexpected tone. The individual is real: socially made, legally shielded, and still capable of surprise. The added note is the surprise."
        },

        'quartet_A_B_E_F': {
            philosophers: ["marx", "nietzsche", "rousseau", "voltaire"],
            title: "Civilization on Trial",
            arendtAppears: false,
            preamble: "The defendant: civilization. The prosecution: everyone. Counsel for the defense has not appeared.",
            movements: [
                {
                    theme: "The Charges",
                    exchanges: [
                        { speaker: "rousseau", text: "I read the indictment, having filed it first. Civilization is charged with the theft of a species from itself: it took pity and returned etiquette, took enough and returned more, took man and returned the opinion of man. The first fence is Exhibit A." },
                        { speaker: "voltaire", text: "*rising, courtly* My learned colleague forgets he mailed me that indictment, and that I replied one longs, reading him, to walk on all fours. I prosecute narrower counts - the rack, the pyre, Jean Calas broken on the wheel. Civilization's crime is not existing. It is malpractice." },
                        { speaker: "marx", text: "Malpractice implies a physician. I charge the institution itself: every civilization so far has been a machine for moving surplus upward - pyramids, cathedrals, factories, the same invoice in three hands. The defendant's character witnesses are its beneficiaries. Note it." },
                        { speaker: "nietzsche", text: "And I appear as prosecutor AND grateful client. Civilization tamed the beast into something interesting; its cruelty carved memory into the animal; without the discipline I indict, none of us could spell 'indictment.' My charge is what it breeds NOW: the tame, the last, the blinking." }
                    ]
                },
                {
                    theme: "The Sentencing Problem",
                    exchanges: [
                        { speaker: "voltaire", text: "Now, sentencing - and here the comedy begins. Abolition? Gentlemen, every remedy on our table is the defendant's product: courts, printing, the leisure to deplore. We are asked to hang the ladder we stand on." },
                        { speaker: "rousseau", text: "I never proposed hanging it - only remembering, at every rung, that it is a ladder and not the sky! Sentence civilization to honesty about its cost. Perpetual honesty. No parole." },
                        { speaker: "marx", text: "Sentence it to labor, rather - its own. Civilization has built the means of its correction: abundance without masters. The defendant is not to be destroyed but expropriated. History is already drafting the order." },
                        { speaker: "nietzsche", text: "History drafts nothing, Karl; men do, when they are strong enough to sign. I sentence the defendant to remain on trial - forever, before judges who love it too much to acquit. A civilization certain of its innocence is the only kind that hangs." }
                    ]
                }
            ],
            finale: "The court adjourns without a verdict. The defendant, as usual, pays for the courtroom.",
            resolution: "Sentence suspended - deliberately. A civilization is acquitted only by its corpses' silence; kept on trial, it may yet improve. The suspension is the mercy, and the leash."
        },

        'quartet_A_B_E_G': {
            philosophers: ["marx", "nietzsche", "rousseau", "mill"],
            title: "Happiness and History",
            arendtAppears: false,
            preamble: "Does history go anywhere - and would we be happier when it arrived? Four timetables, no shared station.",
            movements: [
                {
                    theme: "The Direction of the March",
                    exchanges: [
                        { speaker: "mill", text: "I hold, cautiously, that the ledger improves: fewer burned, fewer enslaved, more literate, more consulted. Progress is real, gentlemen - unheroic, clerical, and real. My grandfather could be flogged into the navy. I may merely be shouted at in Parliament." },
                        { speaker: "rousseau", text: "Your ledger counts what your century values, John Stuart - that is its cunning. Add the columns it omits: men who cannot sit alone in a room, wants invented faster than they can be fed, the poor now poor IN FRONT of shop windows. The savage lacked everything and missed nothing." },
                        { speaker: "marx", text: "You are both right, which is dialectics. Yes, Jean-Jacques: torn from the land, herded into mills, robbed even of their misery's old dignity. And yes, John: the same mills forge the class that ends the robbery. History advances by its bad side. The timetable is grief, and it is going somewhere." },
                        { speaker: "nietzsche", text: "GOING somewhere! There is the shared superstition - Karl's paradise ahead, John's incremental heaven, Jean-Jacques' Eden filed behind instead. History is not a train, gentlemen; it is weather. The only question is what grows in it. Mostly turnips. Occasionally Goethe." }
                    ]
                },
                {
                    theme: "The Passenger's Complaint",
                    exchanges: [
                        { speaker: "rousseau", text: "Then let the turnip speak! While you three timetable the species, actual men are homesick in their own houses. I put one question to history's conductors: happiness for those aboard NOW - or always for a station they will die before reaching?" },
                        { speaker: "marx", text: "Now is a station too, Jean-Jacques, and I did not lay the track. The present generation is not sacrificed BY my theory; it is being sacrificed anyway, hourly, at wages. I merely propose the sacrifice acquire a destination." },
                        { speaker: "nietzsche", text: "And I refuse the whole religion of destinations. Suppose this life, exactly as it is, returned to you eternally - every mill shift, every toothache, every committee. Could you say YES to that? There is my test. It requires no future. It requires spine." },
                        { speaker: "mill", text: "Friedrich, I failed your test at twenty, and it nearly killed me - the machine said yes, the man said no, and poetry had to arbitrate. So I distrust all grand timetables, including my own. Happiness comes sideways, while one attends to something else. Perhaps history does too." }
                    ]
                }
            ],
            finale: "The timetable dissolves; the passengers remain, mid-journey, disputing whether the train exists.",
            resolution: "Suspended: history will not resolve on schedule, and happiness, watched, evaporates. Both arrive sideways, while the argument holds our attention. Perhaps that is what the argument is for."
        },

        'quartet_A_B_F_G': {
            philosophers: ["marx", "nietzsche", "voltaire", "mill"],
            title: "Freedom's Voices",
            arendtAppears: false,
            preamble: "Four liberators unpack the word 'freedom' and find four different tools wrapped in the same flag.",
            movements: [
                {
                    theme: "Free From What?",
                    exchanges: [
                        { speaker: "voltaire", text: "From the lie, first - the miracle that licenses the dungeon. A man free to doubt aloud is already half escaped; I tunneled out of two centuries with a goose quill. Everything else is furniture." },
                        { speaker: "mill", text: "From the neighbors, next, Monsieur - I say it with affection for neighbors. The law stopped racking heretics and society took up the tongs: custom, opinion, the polite siege of the different. My harm principle is a fence against the well-meaning." },
                        { speaker: "marx", text: "Fences, quills - freedom from want, gentlemen, or your liberties are a menu nailed outside a locked kitchen. The freedom of the propertyless is the freedom to choose an employer or starve, twice daily. Doubt and eccentricity digest poorly on an empty stomach." },
                        { speaker: "nietzsche", text: "Free FROM, free FROM - beggars' grammar! Any slave can list his chains. Free FOR WHAT, gentlemen? Voltaire, free to mock - and then? John, free to differ - toward what? Karl, fed - for what afterward? A freedom that cannot answer 'for what' is a door banging in the wind." }
                    ]
                },
                {
                    theme: "Free For What?",
                    exchanges: [
                        { speaker: "mill", text: "For the experiments, Friedrich - I can answer. Free so that a thousand ways of living may be tried and compared, most failing, a few remaking the species. I cannot know in advance which oddity is the next Socrates. That ignorance is the whole argument." },
                        { speaker: "voltaire", text: "For the pleasure of it, may I add - a freedom used only solemnly is a cathedral with no wine cellar. I cultivated my garden AND my enemies. Both bore fruit." },
                        { speaker: "marx", text: "For the first act of human history, gentlemen - everything so far has been rehearsal in costume. Beyond necessity's kingdom lies freedom's: labor become life's own want - to hunt in the morning, criticize after dinner, and never be filed under either." },
                        { speaker: "nietzsche", text: "*softly, for once* And for self-overcoming - the freedom to legislate one's own table of values and be crushed by it honestly. Look at us: the joke, the experiment, the abundance, the summit. Four freedoms, no treaty. Good. A treaty would have been a new prison." }
                    ]
                }
            ],
            finale: "Four keys on one ring, and no lock in sight that takes them all.",
            resolution: "No chord contains these four - the cluster is the finding. Freedom has no tonic: it is doubt, difference, bread, and becoming, each keeping the others from ruling. In tune only while quarreling."
        },

        'quartet_A_C_D_E': {
            philosophers: ["marx", "hobbes", "locke", "rousseau"],
            title: "The Social Contract Wars",
            arendtAppears: true,
            preamble: "Three drafts of the founding bargain lie on the table - and an auditor asks whether anyone was free to decline.",
            movements: [
                {
                    theme: "The Terms",
                    exchanges: [
                        { speaker: "hobbes", text: "The terms are brutally simple, gentlemen: each man lays down his right of war, provided all others do, and the sword collects the signatures. Not affection - covenant. I watched the alternative empty villages." },
                        { speaker: "locke", text: "Simpler still, Thomas, and less bloody: we contract to secure what nature already gave - life, liberty, estate. The sovereign is a party to the agreement, not its owner. Break trust, and the contract reverts to its makers." },
                        { speaker: "rousseau", text: "You have both drafted surrenders, not contracts! Each gives himself to ALL, and so to no one - and receives himself back, a citizen. The clause you keep omitting, John, is equality: a compact between rich and poor is a treaty between the wolf and the pantry." },
                        { speaker: "marx", text: "Gentlemen, produce the document. No one has ever seen it - because the actual contract is signed daily, at the factory gate, between a man with capital and a man with hunger, both free as air. Your states of nature are the market, projected backward and called eternal." }
                    ]
                },
                {
                    theme: "The Signatures",
                    exchanges: [
                        { speaker: "locke", text: "Tacit consent, Karl - the man who travels the king's highway and keeps his purse under the king's peace has signed with his feet. Though I grant the doctrine has been stretched further than I would walk it." },
                        { speaker: "hobbes", text: "And consent under fear is still consent, John - I insist on the clause; it is the only kind history stocks. The conquered who submits, the frightened who covenant: the contract's beauty is that it does not require good weather." },
                        { speaker: "rousseau", text: "Then hear what you have both confessed! A signature extracted by hunger or the sword obligates no one - it binds like a highwayman's receipt. The contract must be re-signed by every generation, or it is not consent. It is inheritance of chains." },
                        { speaker: "marx", text: "And when a generation declines to re-sign, Jean-Jacques? I will tell you the procedure: property calls its lawyers, the lawyers call the state, and the state - John's trustee, Thomas's peacekeeper - reveals which party drafted it. The war in these contract wars was never metaphorical." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "A draft of cold air, as if a door had opened onto the century where the contracts burned. A woman enters carrying no papers at all.",
                line: "I watched states void every contract at once, and what fell out was not your war of all against all, Thomas. It was people left with nothing to promise and no one obliged to hear them. Your theories never imagined the stateless - the man no contract will have. From them I learned the first right: the right to have rights. No signature secures it. Only other people do."
            },
            finale: "Three contracts and an audit await a signature that must arrive fresh in every generation.",
            resolution: "Suspended - the fourth hanging over the third, consent forever pending. A founding is never finished: the contract holds exactly as long as the living keep choosing to sign. That pen never dries."
        },

        'quartet_A_C_D_F': {
            philosophers: ["marx", "hobbes", "locke", "voltaire"],
            title: "Foundations of Modernity",
            arendtAppears: false,
            preamble: "Four masons of the modern world tour the finished building - and quietly note which cracks they poured themselves.",
            movements: [
                {
                    theme: "What We Built",
                    exchanges: [
                        { speaker: "hobbes", text: "I laid the foundation stone, gentlemen, and it is not pretty: the discovery that order is MADE. No divine mortar, no natural hierarchy - an artificial man, built by frightened ones. Modernity begins when men stop finding the state and start constructing it." },
                        { speaker: "locke", text: "And I fitted the load-bearing walls, Thomas - limits. Power held on conditions, toleration for the sects, property as the fence around a man's labor. The modern discovery is not only that we build the house, but that the builder may not lock every room." },
                        { speaker: "voltaire", text: "I did the windows, gentlemen - and knocked several through walls you two had certified structural. Publicity! The lettre de cachet dies in daylight; so does the miracle. A modern state is one that can be laughed at, in print, by Tuesday." },
                        { speaker: "marx", text: "And I surveyed the ground you all built on: capital. Be proud - your artificial man, your fenced labor, your daylight dissolved feudal Europe like acid; all that is solid melts into air. I admired it in print, gentlemen, in the Manifesto itself. Then I sent the bill." }
                    ]
                },
                {
                    theme: "The Cracks",
                    exchanges: [
                        { speaker: "voltaire", text: "The bill, yes. Let us itemize what we omit from the brochures. My daylight shines impartially on cathedrals and on stock frauds; I freed the mind, and the mind, at its first liberty, opened a casino." },
                        { speaker: "locke", text: "My fence line has been surveyed... generously. I wrote a proviso - enough, and as good, left for others - and my heirs recite the ownership and skip the proviso. A limit no one enforces is a preface." },
                        { speaker: "hobbes", text: "And my artificial man has grown organs I never drew - ministries, police, files. I designed an awe to end the war of all against all. I did not ask what happens when the awe is bored, and peaceful, and still hungry." },
                        { speaker: "marx", text: "Keep your dismay, gentlemen - it does you credit and no good. The cracks are not flaws in the design; they ARE the design, bearing weight. A house built on accumulation settles toward its heaviest tenant. Admit only this: the building was never finished, and is not ours." }
                    ]
                }
            ],
            finale: "Four architects on the unfinished roof at dusk, admiring the view and testing, with one foot each, the joists.",
            resolution: "D minor seventh - accomplishment in a minor key. They built the modern world, and it is magnificent, and none of them would certify it safe. Pride and misgiving resolve into one chord: it stands, so far."
        },

        'quartet_A_C_E_F': {
            philosophers: ["marx", "hobbes", "rousseau", "voltaire"],
            title: "Order and Its Enemies",
            arendtAppears: false,
            preamble: "One man sells order; three arrive with complaints. By closing time, everyone has bought something.",
            movements: [
                {
                    theme: "The Complaints Department",
                    exchanges: [
                        { speaker: "hobbes", text: "State your grievances singly, gentlemen; the sovereign hears petitions in an orderly fashion. That orderliness, I note before we begin, is my entire product." },
                        { speaker: "voltaire", text: "Then the service, Thomas, has declined. Your product jailed me twice, exiled me thrice, and burned better books than either of ours. I do not oppose order - I oppose order with a censor's stamp where its conscience should be." },
                        { speaker: "rousseau", text: "My complaint is older, Monsieur. Order was founded crooked: the rich man, frightened for his stolen goods, invented 'law and order' and sold it to the poor as protection - the shrewdest confidence trick in history. I have the pamphlet with me. I wrote it." },
                        { speaker: "marx", text: "And I file the modern edition, Thomas: your peace patrols the perimeter of property and calls the patrol neutrality. Strikes are 'disorder'; starvation wages are 'stability.' Your Leviathan keeps excellent order - in one direction." }
                    ]
                },
                {
                    theme: "The Counteroffer",
                    exchanges: [
                        { speaker: "hobbes", text: "Noted, all three - now the counteroffer. Monsieur, your press requires a peace to print in. Jean-Jacques, your tender compact requires someone to disarm the man who mocks it. Karl, your revolution's first act, by your own account, is to seize - what was the word - ORDER. I stock the one good none of you can boycott." },
                        { speaker: "voltaire", text: "*laughing despite himself* He has us at the ledger, gentlemen. I did prefer my tyrants strong enough to ignore me - one cannot satirize a riot." },
                        { speaker: "rousseau", text: "I concede it through clenched teeth: even the general will needs a quiet room to deliberate in. But the room's quiet is not the room's PURPOSE, Thomas - forget that, and the meeting never starts." },
                        { speaker: "marx", text: "Order as scaffolding, then - never as monument. I will sign that, dated, with a review clause every generation. You will find, Thomas, that I read contracts closely." }
                    ]
                }
            ],
            finale: "The shop closes with every complaint upheld and the merchandise sold anyway - order, on revised terms.",
            resolution: "F major seventh: true accord with one note sweetly refusing to settle. Order they all need; the unresolved seventh keeps asking order for whom - and the chord is finer for never quite answering."
        },

        'quartet_A_C_E_G': {
            philosophers: ["marx", "hobbes", "rousseau", "mill"],
            title: "Society and the Individual",
            arendtAppears: false,
            preamble: "Does society make us, serve us, corrupt us, or simply outnumber us? Four men take the question personally.",
            movements: [
                {
                    theme: "Which Made Which?",
                    exchanges: [
                        { speaker: "hobbes", text: "Outside the commonwealth, gentlemen, there are no persons - only bodies in motion with opinions. Contract first; then trade, letters, clocks, philosophy. The individual you all cherish is the state's most expensive manufacture." },
                        { speaker: "rousseau", text: "Manufactured - yes, that is precisely the indictment, Thomas! Natural man was whole and solitary; social man exists only in the eyes of others, a house built entirely of windows. Society did not make the individual. It made the PERFORMANCE of one." },
                        { speaker: "mill", text: "And yet, Jean-Jacques - forgive me - where does one desert to? I was manufactured myself, deliberately, by my father, as one manufactures a barometer. What saved me was not solitude but OTHER society: poetry, friendship, one remarkable woman. The cure for bad company is not no company." },
                        { speaker: "marx", text: "John Stuart edges toward the truth and stops to apologize to it. Man is a species-being, gentlemen: even your hermit, Jean-Jacques, thinks in a language he did not invent, with a head full of neighbors. The individual is not society's opposite - he is its product, currently produced badly." }
                    ]
                },
                {
                    theme: "The Terms of Membership",
                    exchanges: [
                        { speaker: "rousseau", text: "Badly - there we touch! Then state your terms, gentlemen, for I have mine: I will live among men the day no man must smile for his bread. Until then my window looks out at society, and my door, you will notice, has a lock." },
                        { speaker: "hobbes", text: "My terms are posted, and modest: obey, and be protected. You may keep the lock, Jean-Jacques. The sovereign owns the street." },
                        { speaker: "marx", text: "Terms are exactly the point, Thomas - yours were dictated. Change the production and you change the membership: an association in which the free development of each is the CONDITION for the free development of all. I put it in the Manifesto's one gentle sentence." },
                        { speaker: "mill", text: "And I will co-sign that sentence, Karl, with one rider in my hand: the association must protect the member who declines to develop as scheduled. A society is measured by what it does with its remainders - its cranks, heretics, and locked doors. I have generally been fondest of the remainders." }
                    ]
                }
            ],
            finale: "The membership forms lie signed, amended, and initialed against abuses - and everyone quietly keeps a copy.",
            resolution: "A minor seventh - membership in a wistful key. There is no exit from society, and all four have stopped pretending otherwise; the seventh holds the remainder: the person the crowd will never quite contain."
        },

        'quartet_A_C_F_G': {
            philosophers: ["marx", "hobbes", "voltaire", "mill"],
            title: "Power and Progress",
            arendtAppears: false,
            preamble: "Four engines are wheeled in to explain how the world improves. None of them starts without the others.",
            movements: [
                {
                    theme: "The Engines",
                    exchanges: [
                        { speaker: "hobbes", text: "Progress, gentlemen, is a tenant of peace. No arts, no letters, no navigation in the war of every man - fear of violence is the mother of every academy. My sword does not write books. It makes books possible." },
                        { speaker: "voltaire", text: "Yet your sword, Thomas, reads over the author's shoulder. My engine is criticism: England buried Newton like a king because it let men doubt Aristotle aloud. Progress is heresy, licensed - each age advances exactly as far as its blasphemers go unhanged." },
                        { speaker: "mill", text: "And unhanged blasphemers need somewhere to differ, Monsieur - my engine is the experiment in living. Truth wants collision; character wants trying. A society of one opinion is becalmed, however correct the opinion. Antagonism, gentlemen, is the ship's wind." },
                        { speaker: "marx", text: "Wind, licenses, peace - superstructure, all of it. The engine is the engine: water frame, spinning jenny, steam. The hand-mill gives you the feudal lord, the steam-mill the industrial capitalist - and your liberties, John Stuart, arrived by rail. Progress is production quarreling with its own property forms." }
                    ]
                },
                {
                    theme: "The Stall",
                    exchanges: [
                        { speaker: "voltaire", text: "Then observe the mechanism seize, Karl. Your steam-mill hires my censors back: no baron ever burned pamphlets as efficiently as a proprietor buys the paper. Each engine, it appears, manufactures its own brake." },
                        { speaker: "mill", text: "I confirm it from my own district, Monsieur - prosperity breeding conformity, the mass content to have opinion delivered like coal. My free collisions require colliders, and comfort produces passengers." },
                        { speaker: "hobbes", text: "And my peace, I concede - one entry only, gentlemen, savor it - can pickle a people as well as preserve them. An awe too complete leaves nothing moving but the sovereign's clock." },
                        { speaker: "marx", text: "So the engines stall each other, and you are all surprised. That grinding, gentlemen, is history's actual sound: every order builds the tools that outgrow it, then hires philosophers to call the fit permanent. The brake and the engine are the same part. It has never once held." }
                    ]
                }
            ],
            finale: "Four engines coupled to one train, each braking the others - and the train, unaccountably, still moving.",
            resolution: "Suspended, mid-motion: progress never resolves to a single engine, and stalls whenever one claims the whole track. Peace, heresy, collision, production - the train runs on the argument between them."
        },

        'quartet_A_D_E_F': {
            philosophers: ["marx", "locke", "rousseau", "voltaire"],
            title: "The Enlightenment and Its Heirs",
            arendtAppears: false,
            preamble: "Three men who lit the eighteenth century meet the heir who says they left the job half done - and the wiring exposed.",
            movements: [
                {
                    theme: "The Estate",
                    exchanges: [
                        { speaker: "voltaire", text: "The will is read, gentlemen: we left them reason, tolerance, and the habit of laughing at bishops. No small estate. When I arrived, Europe still broke men on wheels for rude songs about the Virgin. When I left, it merely bankrupted them." },
                        { speaker: "locke", text: "And the deed runs deeper than the wit, Monsieur: government by consent, toleration in law, the mind's freedom argued from the mind's nature. We proved arbitrary power ILLEGITIMATE - the age merely took a century to serve the papers." },
                        { speaker: "rousseau", text: "And I am in the will as the disinherited son who told the truth at dinner. Your lights burned bright and warmed nobody: sciences and arts garlanding iron chains, politeness perfected while inequality compounded. I loved you both. I said it anyway." },
                        { speaker: "marx", text: "And I am the executor nobody appointed. A magnificent estate, gentlemen - and mortgaged. Your reason freed trade before men; your consent enfranchised property before persons; the Rights of Man arrived wearing the Rights of the Bourgeois underneath. I have come to foreclose on the difference." }
                    ]
                },
                {
                    theme: "The Unfinished Wing",
                    exchanges: [
                        { speaker: "locke", text: "Foreclose carefully, Karl. My century learned that demolishing arbitrary power is easier than not becoming it. Executors in a hurry have historically moved into the master bedroom." },
                        { speaker: "voltaire", text: "*swirling his glass* He is right, and I hold the guillotine receipts. Yet the boy has a point, John - we did stop at the drawing room. I mocked the Church and dined with Frederick; my courage kept a seating chart." },
                        { speaker: "rousseau", text: "Voltaire, honest! Mark the date on the wall! Then finish the house, gentlemen: the light must reach the kitchen, the field, the nursery - or it is a chandelier, admiring itself. I asked for a compact of equals. I am still holding the pen." },
                        { speaker: "marx", text: "Keep holding it, Jean-Jacques - history is looking for a signature. The Enlightenment is not refuted; it is UNFINISHED. Reason stopped at the factory gate and called the rest of the building private. The heirs' work is one sentence: turn on the lights in every room the deed forgot." }
                    ]
                }
            ],
            finale: "The chandelier blazes over a house half-lit; four shadows argue over the fuse box, fondly.",
            resolution: "D minor with an added ninth: inheritance in a wistful key, one bright tone of the unfinished ringing above it. The light was real, the shadows are real, and the estate passes to whoever reads next."
        },

        'quartet_A_E_F_G': {
            philosophers: ["marx", "rousseau", "voltaire", "mill"],
            title: "Dreams of a Better World",
            arendtAppears: false,
            preamble: "Four utopias unpacked on one table: a republic, a garden, a commune, and a debating society with excellent rules.",
            movements: [
                {
                    theme: "The Brochures",
                    exchanges: [
                        { speaker: "rousseau", text: "Mine first, for it is oldest: a small republic where every citizen can be known, none can buy another, and the laws are few enough to be loved. Not Eden, gentlemen - I know that road is closed. Call it Geneva, as Geneva should have been." },
                        { speaker: "voltaire", text: "Candide toured six of those, Jean-Jacques; the survivors send regards. My better world is smaller and EXISTS: my garden at Ferney - watches made, taxes low, no monk within a morning's ride, and the wretched of three kingdoms welcome at the gate. Utopia is a well-run village with a printing press." },
                        { speaker: "mill", text: "Mine, I confess, is less a place than a weather: a society where no opinion is safe from challenge and no person from improvement - each life an experiment, results published, cruelty alone forbidden. I dream, gentlemen, of institutionalized disagreement. I am aware of how that sounds." },
                        { speaker: "marx", text: "You are all decorating cells in the same prison. My world has no brochure because it has no landlord: production in common, the state withered to a filing cabinet, man at last making history on purpose. I decline to draw it further - recipes are for the cook-shops of the future. I deal in the demolition order." }
                    ]
                },
                {
                    theme: "The Neighbors' Objections",
                    exchanges: [
                        { speaker: "voltaire", text: "Then let us inspect one another's paradises, as neighbors do. Karl: a world without landlords still has locksmiths. Who holds YOUR keys, and may I mock him in print? ...You did not answer. That silence is a constitution." },
                        { speaker: "rousseau", text: "And your Ferney, Monsieur, is a benevolent kingdom of ONE - utopia as a proprietor's hobby. The wretched at your gate eat, yes, and applaud on schedule. My republic at least asks men to rule each other, not to be gardened." },
                        { speaker: "mill", text: "Jean-Jacques, yours frightens me most gently: a town where everyone is known has no room to be unknown in - and some of us survived childhood only by that room. I will take your equality, if I may keep the door that locks from the inside." },
                        { speaker: "marx", text: "Note what has occurred, gentlemen: each dream corrected by the others' nightmares. That process - not my commune, not your garden, republic, or debating weather - may be the only better world actually under construction. History, as usual, is building it without asking us." }
                    ]
                }
            ],
            finale: "Four blueprints on one table, each annotated in the other three hands - the marginalia better than any single plan.",
            resolution: "No chord - four dreams with no common tonic, agreeing only to keep arguing in tune. Perhaps that is the better world already in session: every utopia audited by neighbors it cannot evict."
        },

        'quartet_B_C_D_E': {
            philosophers: ["nietzsche", "hobbes", "locke", "rousseau"],
            title: "Human Nature: Four Portraits",
            arendtAppears: false,
            preamble: "Four portraits of man hang in one gallery: predator, pupil, exile, sketch. The sitter, as usual, failed to appear.",
            movements: [
                {
                    theme: "The Gallery",
                    exchanges: [
                        { speaker: "hobbes", text: "Mine is painted from life, gentlemen - 1642 to 1651, England sitting for it daily. Subject: a creature of appetite and fear, dangerous chiefly when hopeful. I flatter no one. Flattery is how the sitting turned to shooting." },
                        { speaker: "locke", text: "Grim work, Thomas, and the varnish is fear itself. Mine shows the same creature younger: a white paper, waiting. Paint him fearful and he learns fear; reason with him and he reasons. Your portrait is an accusation. Mine is a curriculum." },
                        { speaker: "rousseau", text: "And both were painted indoors! Mine I sketched from the window - the subject before the academies got him: solitary, whole, pitying whatever suffers, comparing himself to no one. Every wrinkle you two recorded, civilization put there. You painted the frame and called it the face." },
                        { speaker: "nietzsche", text: "Three finished portraits - how proud you are of the varnish! Mine I leave deliberately incomplete: man is the as-yet-undetermined animal, a sketch revising itself while you grind your pigments. Hang your certainties, gentlemen. Mine at least admits it is still wet." }
                    ]
                },
                {
                    theme: "The Sitter Speaks",
                    exchanges: [
                        { speaker: "locke", text: "Yet note what our disagreement proves. Four educated eyes, one species, no consensus - the sitter is either very various or very shy. My canvas at least explains the variety: different hands wrote on us." },
                        { speaker: "hobbes", text: "Or the variety is costume, John, and the fear beneath is uniform. Strip any of your subjects - pupil, innocent, sketch - and maroon him one hungry winter, and my portrait walks in wearing his face. I have seen it happen to bishops." },
                        { speaker: "rousseau", text: "What you saw, Thomas, was your patron's world confirming its own paint! Man shown wolves learns wolfing - your portrait TEACHES its subject; that is its horror. Hang mine in the schoolroom instead, and see what walks in twenty years hence." },
                        { speaker: "nietzsche", text: "And there, Jean-Jacques, you betray the secret of all four easels: each of us paints the man his philosophy requires. The fear needs the wolf, the curriculum needs the paper, the indictment needs the exile - and I, yes, need the sketch. The portraits are self-portraits. They always were." }
                    ]
                }
            ],
            finale: "Four canvases turned to face the room - and in each frame, unmistakably, the painter.",
            resolution: "No chord: the notes will not agree on a root, and the portraits will not agree on a face. The gallery's verdict - every theory of human nature is a confession. The species keeps its likeness unpainted."
        },

        'quartet_B_C_D_F': {
            philosophers: ["nietzsche", "hobbes", "locke", "voltaire"],
            title: "Reason on Trial",
            arendtAppears: false,
            preamble: "Reason stands accused in a courtroom it designed, before judges it trained. The defense keeps citing the prosecution.",
            movements: [
                {
                    theme: "The Case for the Defense",
                    exchanges: [
                        { speaker: "locke", text: "I appear for the defendant. Reason is the candle the Lord set up in us - dim, I grant, but sufficient for our concerns: it found the laws of nature, the limits of kings, the grounds of toleration. Dim light, honestly used, beats brilliant darkness." },
                        { speaker: "voltaire", text: "Co-counsel, entering exhibits: inoculation, Newton, the acquittal of Jean Calas - posthumous, gentlemen, but reason won him the verdict the Church denied him with a grave. My client's record is the only one in Europe improving by the decade." },
                        { speaker: "hobbes", text: "The court should hear what the defendant does for a living. Reason is reckoning - a clerk, hired by the passions and paid by the appetite. A superb clerk! But in the war I watched him keep books for both armies with equal diligence. Character witness, gentlemen. Not judge." },
                        { speaker: "nietzsche", text: "And I appear for the prosecution - reluctantly, the prosecution being also my client's invention. Whence this famous faith in reason, gentlemen? A moral demand: truth at any price. How very Christian, that pricing! Your candle, John, is a votive. I ask the court to note who lit it." }
                    ]
                },
                {
                    theme: "The Verdict Problem",
                    exchanges: [
                        { speaker: "voltaire", text: "The prosecution will now propose an alternative illumination. We are waiting, Friedrich. Instinct? Blood? The stomach? I have seen those courts in session - they meet at night, in mobs, and their verdicts wear pitch and feathers." },
                        { speaker: "locke", text: "And note, Friedrich, that your indictment travels by syllogism - premise, evidence, conclusion, neatly filed. You reason splendidly against reason. The defendant thanks you for the retainer." },
                        { speaker: "nietzsche", text: "Of course I use the clerk, John - he is the best clerk we have! I dispute his PROMOTION. Reason as servant of life: magnificent. Reason as owner - measuring, filing, embalming until nothing dances - that is the fraud on trial. Even my hammer, gentlemen, keeps excellent time." },
                        { speaker: "hobbes", text: "Then the court has its finding: the defendant is guilty of impersonating a sovereign and indispensable as a minister. No one leaves the room, since the room is his. Sentence: supervised employment, in perpetuity. All parties to supply the supervision - and God help the parties." }
                    ]
                }
            ],
            finale: "Court adjourns on unstable ground: the bench, the dock, and the gavel are all the defendant's handiwork.",
            resolution: "B diminished - a chord with no floor, stacked entirely on itself. Reason judging reason finds no ground outside its own courtroom; it stands, if it stands, on use, not proof. Mind the step."
        },

        'quartet_B_C_D_G': {
            philosophers: ["nietzsche", "hobbes", "locke", "mill"],
            title: "The Individual and Power",
            arendtAppears: false,
            preamble: "One person, and the power that surrounds him: sold, loaned, fenced, or seized? Four contracts on the table.",
            movements: [
                {
                    theme: "The Terms on Offer",
                    exchanges: [
                        { speaker: "hobbes", text: "The commonwealth's offer, priced to survive scrutiny: the subject surrenders judgment on public things; the sovereign delivers a life not ended by neighbors. All liberties dangle from that clause. The small print is a casualty list." },
                        { speaker: "locke", text: "Read the deed more carefully, Thomas: some articles were never ours to sell. Life, liberty, and estate travel with the person - power may be lent for their protection and recalled for their abuse. The subject is not a purchase. He is the landlord." },
                        { speaker: "mill", text: "And may I extend the survey inward? The deed must also bind the neighbors, John - the majority, custom, the moral police of the parlor. Over himself, over his own body and mind, the individual is sovereign. That sentence has no exceptions clause, and I have spent a career declining to add one." },
                        { speaker: "nietzsche", text: "Contracts, deeds, clauses - a NOTARY'S metaphysics! Gentlemen, power is not paperwork; it is appetite, gradient, ascent. Your individual is not power's counterparty - he is its instrument or its artist. The herd files claims. The strong file nothing." }
                    ]
                },
                {
                    theme: "The Enforcement Question",
                    exchanges: [
                        { speaker: "locke", text: "Then, Friedrich, a plain question from a plain notary: when your artist of power wants my orchard, what stands between us? Name it - or concede that your aristocracy of appetite is Thomas's state of nature with better prose." },
                        { speaker: "nietzsche", text: "*delighted* Better prose is not nothing, John! But I concede more than you expect: the sovereign individual - the one entitled to make promises - is bred by long ages of exactly your dreary law. The cage came first; the bird is its escape. I honor the cage. From outside." },
                        { speaker: "hobbes", text: "The bird will forgive me for noting where escaped birds winter. But mark what the German admits, gentlemen: even his free spirit is the sword's grandson. Every liberty in this room was minted in my treasury." },
                        { speaker: "mill", text: "Minted, Thomas, yes - and a mint is not an owner. My accounting: power made the individual possible; the individual is now the only audit power receives. Neither may retire. 'Who yields?' stays open - kept open on purpose, I have come to believe, and we are the keeping." }
                    ]
                }
            ],
            finale: "Sword, deed, fence, and flight arranged around one small figure - who, inconveniently for all four theories, keeps moving.",
            resolution: "Suspended: the fourth leans on the third and neither falls. Power makes persons possible; persons make power answerable - a settlement forever pending, renewed at each asking. The asking is the liberty."
        },

        'quartet_B_C_E_F': {
            philosophers: ["nietzsche", "hobbes", "rousseau", "voltaire"],
            title: "Civilization: Pro and Con",
            arendtAppears: false,
            preamble: "Motion before the house: that civilization has been worth the receipts. One vote for, two against, one loud abstention.",
            movements: [
                {
                    theme: "The Division",
                    exchanges: [
                        { speaker: "hobbes", text: "I move the motion, and briskly: without civilization - the sword, the covenant, the common power - your lives are solitary, poor, nasty, brutish, and short. Gentlemen, three of you are only alive to vote against it because it passed. Carried, I should think." },
                        { speaker: "rousseau", text: "Against, with every fiber! Your motion counts what civilization saved and hides what it spent: pity, wholeness, the sweet equality of men who need nothing from each other. You did not rescue natural man, Thomas - you invented a drowning so you could invoice the plank." },
                        { speaker: "voltaire", text: "For - conditionally, as I pay all my bills. Civilization gave us surgery without sermons, and Lisbon rebuilt while the priests were still explaining the earthquake. Its crimes are on file with me personally, gentlemen. I merely note the filing cabinet is ALSO civilization." },
                        { speaker: "nietzsche", text: "I abstain - loudly. You are voting on a breeding program: civilization is the taming of the human animal, and taming CUTS. It carved conscience into us with red-hot instruments; I neither forgive that nor vote to undo it - the wound is where the music enters. Count me as the sound of the question itself." }
                    ]
                },
                {
                    theme: "The Recount",
                    exchanges: [
                        { speaker: "voltaire", text: "Before the tally, a practical amendment: more of the complaint against civilization is printed on its own presses than anywhere else on earth. I move we keep the machine and change the operators. Quarterly." },
                        { speaker: "rousseau", text: "And I move what none of you dares second: keep the machine, but let it remember the meadow it is built on! Teach the child before the citizen, the heart before the ledger - or your presses, Monsieur, will print nothing but better-argued chains." },
                        { speaker: "hobbes", text: "The chair notes that both amendments presuppose the peace the motion provides, and rules - with the tedium of a man never refuted, merely resented - that the house may abuse civilization all it likes, PROVIDED the house stands. Order is the floor of this assembly, not one of its options." },
                        { speaker: "nietzsche", text: "Then the abstention's final commentary: a civilization that can hold this session - that pays its own prosecutors, prints its own indictments, and breeds men who bite the hand that tamed them - is not to be voted up or down. It is to be OVERCOME, gratefully. The house is a chrysalis. Preserving it is not the same as staying inside." }
                    ]
                }
            ],
            finale: "The motion carries, fails, and dissolves, depending on the teller - and the house votes to remain in session indefinitely.",
            resolution: "No chord - ayes, noes, and an abstention that outsings both. Civilization's true constitution: an assembly that survives by keeping its own worth an open question. The session is the yes."
        },

        'quartet_B_C_E_G': {
            philosophers: ["nietzsche", "hobbes", "rousseau", "mill"],
            title: "Order, Nature, Freedom, Happiness",
            arendtAppears: false,
            preamble: "Four men each guard one door of the good life - and discover the doors all open into the same house.",
            movements: [
                {
                    theme: "Four Doors",
                    exchanges: [
                        { speaker: "hobbes", text: "I keep the outer door, gentlemen: order. Not because it is noble - because everything noble is indoors. Your natures, freedoms, and felicities are house-guests of the peace; I merely ask that the guests stop insulting the walls." },
                        { speaker: "rousseau", text: "And I keep the garden door, Thomas - the one your masons bricked over. Nature: the body that walks, the heart that pities before it calculates. A house sealed against its garden is not a dwelling. It is a specimen jar with rent." },
                        { speaker: "mill", text: "The inner doors are mine, gentlemen - all of them, unlocked. Freedom: each resident to arrange his own room, read his own books, make his own instructive mistakes. A house is judged by whether one may shut a door from the inside and open it again from the same side." },
                        { speaker: "nietzsche", text: "And I keep the staircase to the roof. Order, garden, unlocked rooms - excellent, a fine house for CONVALESCENTS. But some resident will always climb past the last banister, to build in the weather. Lock the roof, gentlemen, and your good house becomes a good kennel." }
                    ]
                },
                {
                    theme: "The House Tour",
                    exchanges: [
                        { speaker: "rousseau", text: "Let us test each other's doors, then. Thomas, I have seen your outer door from the wrong side - the poor man's side, where 'order' reads 'keep out.' A peace that only property enjoys is a garden wall, not a wall against the wolf." },
                        { speaker: "hobbes", text: "And I have watched your garden door swing in a civil war, Jean-Jacques - it opens onto the meadow right up until the harvest fails, and then onto my chapter thirteen. But I grant the wall wants windows, or the tenants hang themselves indoors. Peace unenjoyed is unrentable." },
                        { speaker: "mill", text: "Then note what is happening, gentlemen: each door, defended alone, becomes a wall; opened to the others, a passage. My unlocked rooms need Thomas's gate, Jean-Jacques's garden air, and - I say this with some astonishment - Friedrich's roof access. Eccentricity requires a height to be eccentric toward." },
                        { speaker: "nietzsche", text: "And the roof, I confess between us, requires the house - I have tried building in pure weather; one gets aphorisms and pneumonia. Very well, John Stuart: a guarded gate, a wild garden, no interior locks, an open roof. I would not live there forever. I would recommend it to everyone I love." }
                    ]
                }
            ],
            finale: "Four doorkeepers stand in one hallway, keys exchanged - the house, briefly, at peace with its own architecture.",
            resolution: "C major seventh: real accord, one sweet tone left ringing. The good life needs all four doors - and the seventh is the roof door, ajar, through which somebody is always climbing toward more than the house can hold."
        },

        'quartet_B_C_F_G': {
            philosophers: ["nietzsche", "hobbes", "voltaire", "mill"],
            title: "Authority and Its Critics",
            arendtAppears: false,
            preamble: "Authority takes questions from the floor: the satirist, the liberal, the immoralist - and its own counsel, billing by the hour.",
            movements: [
                {
                    theme: "Questions from the Floor",
                    exchanges: [
                        { speaker: "hobbes", text: "I will represent authority, since none of you will and someone must. Its case is one sentence long: covenants without the sword are but words. Everything you three do for a living - mocking, dissenting, transvaluing - is done inside a peace someone armed. Questions." },
                        { speaker: "voltaire", text: "One, from the back row of the Bastille, where I researched. If authority exists to keep the peace, why does it keep, in my experience, mostly its own secrets? An institution that cannot survive a pamphlet was never load-bearing, Thomas. It was scenery with a garrison." },
                        { speaker: "mill", text: "A supplementary, if I may. Grant the sword, Thomas - grant every word of your chapter seventeen. My question is narrower and, forgive me, sharper: by what right does the peace extend past my neighbor's safety into my neighbor's OPINIONS? Authority that answers 'habit' has stopped being government and become weather." },
                        { speaker: "nietzsche", text: "And my question is for the questioners! You bargain with authority like tenants disputing rent - cap it, audit it, publish the accounts. I ask where the LANDLORD came from. All authority is congealed obedience: someone once commanded because he could, and the habit calcified into a right. I merely propose we check, occasionally, whether anyone is still upstairs." }
                    ]
                },
                {
                    theme: "Authority Replies",
                    exchanges: [
                        { speaker: "hobbes", text: "Authority thanks the gentlemen and replies in order. To the satirist: scenery with a garrison has kept more men alive than sincerity without one. To the economist of harm: the line you draw around opinion is drawn in ink my sword supplies. To the German: someone is always upstairs, sir. When you cannot name him, he is merely quieter." },
                        { speaker: "voltaire", text: "Then let us keep him audible! That is my entire politics: authority endures mockery or it deserves none. I have buried two kings rhetorically and note that France ran on regardless - the office survived the joke. Whatever survives the joke may stay." },
                        { speaker: "mill", text: "And whatever survives contradiction, Monsieur - my amendment stands. Authority is a means, tested daily against the one question it cannot answer for itself: what are you FOR this morning? The moment it answers 'for being obeyed,' the court adjourns to the streets." },
                        { speaker: "nietzsche", text: "So the terms emerge, and how comically modest: authority may remain, PROVISIONALLY - mocked by Voltaire, audited by Mill, garrisoned by Hobbes, and inspected in the attic by me. An eternal probation! Gentlemen, we have not abolished the master. We have condemned him to interviews." }
                    ]
                }
            ],
            finale: "Authority remains standing - hat in hand, contract unsigned, probation renewed until further notice.",
            resolution: "Suspended: obedience withheld from resolution. Authority's tenure is never granted, only extended - and the extension hearings, noisy and perpetual, are what a free people sounds like."
        },

        'quartet_B_D_E_F': {
            philosophers: ["nietzsche", "locke", "rousseau", "voltaire"],
            title: "The Self and Its Masks",
            arendtAppears: false,
            preamble: "Four philosophers go looking for the true self. The masks come off, one by one - onto other masks.",
            movements: [
                {
                    theme: "The Unmasking",
                    exchanges: [
                        { speaker: "locke", text: "Let us proceed carefully - identity is my subject, and it is slipperier than it looks. The self is not the body, gentlemen, nor the soul-substance: it is consciousness stitched to memory. I am whoever can remember being me. The prince waking in the cobbler is the prince still." },
                        { speaker: "rousseau", text: "Cold, John, cold - a filing system with a pulse! I know the self another way: from within, as feeling. Beneath the wig, the salon smile, the OPINIONS - a warmth that says I. I spent twelve books confessing mine, every shameful ounce, precisely because no other witness can reach it." },
                        { speaker: "voltaire", text: "Twelve books, Jean-Jacques - such modest packaging. I distrust interiors on principle: I have watched too many men discover, within, exactly the self their audience was buying. Show me what a man DOES - whom he feeds, what he signs, when he flinches. The rest is novelization." },
                        { speaker: "nietzsche", text: "And now watch them vanish, gentlemen! John's rememberer - who is it that DOES the remembering? Jean-Jacques's warm little I - a parliament of drives wearing one name for convenience. Monsieur's public record - masks judging masks. There is no doer behind the deed. Peel the onion honestly and weep at what you do not find." }
                    ]
                },
                {
                    theme: "What Wears the Masks?",
                    exchanges: [
                        { speaker: "rousseau", text: "Then what wept, Friedrich, when I set down in the Confessions the children I gave away? A 'parliament of drives'? Something in me has never stopped paying that page. Call it fiction and you have not found the truth about the self - you have found an anesthetic. I decline it." },
                        { speaker: "locke", text: "And I decline the vertigo, on procedural grounds. Friedrich, when you deny the doer, who signs the denial? Some continuity carried your argument from its first clause to its last - memory, gentlemen, mine again. The onion objection peels every theory and leaves the peeler standing." },
                        { speaker: "voltaire", text: "Peace - an experiment instead. I have been Arouet, prisoner, courtier, exile, gardener, and 'Voltaire,' whom I invented outright. Yet SOMETHING kept the accounts across all six - laughed at the same cruelties, flinched at the same wheel. Perhaps the self is not behind the masks but in the style of their succession. The handwriting, gentlemen, not the signature." },
                        { speaker: "nietzsche", text: "*softly, the organ barely breathing* Monsieur, you have said my sentence more elegantly than I do: one thing is needful - to give style to one's character. Very well: no doer behind the deed, but perhaps a dancer in it. Only do not ask the dance to hold still for its portrait. That is all four of our errors - and the floor, gentlemen, is still moving." }
                    ]
                }
            ],
            finale: "The last mask comes away in their hands - warm, still smiling, and facing both directions.",
            resolution: "A diminished chord: every note leans on a neighbor, and there is no floor. The self finds no ground beneath its masks - only the style of their wearing. The dance holds; the dancer is the dance's rumor."
        },

        'quartet_B_D_E_G': {
            philosophers: ["nietzsche", "locke", "rousseau", "mill"],
            title: "Freedom: Four Dimensions",
            arendtAppears: false,
            preamble: "Freedom measured four ways - fenced, self-legislated, unsupervised, self-mastered - and none of the rulers agree.",
            movements: [
                {
                    theme: "The Measurements",
                    exchanges: [
                        { speaker: "locke", text: "Begin with the measurable, gentlemen: freedom is a boundary honored. My life, liberty, and estate under standing law - not license, LAW; where there is no law, there is no freedom. The fence does not diminish the field. The fence is why it is mine to plant." },
                        { speaker: "rousseau", text: "Fenced freedom, John, is freedom for whatever the fence enclosed first! I measure otherwise: a man is free when he obeys no will but one he helped to make. Not the absence of law - the AUTHORSHIP of it. Your field-holder is free; the man who trims his hedges votes nowhere and obeys everything." },
                        { speaker: "mill", text: "I would carry the survey past the statute book entirely. A man may be perfectly enfranchised, John's fences all in order, Jean-Jacques's assembly duly attended - and still unfree at his own dinner table, policed by the raised eyebrows of his relations. My measure is homelier: may he live as seems good to himself, without asking the room?" },
                        { speaker: "nietzsche", text: "Three EXTERNAL rulers, gentlemen, laid against a door that opens inward. Fences, franchises, tolerant relations - and behind the well-measured door, a man who obeys his appetites like a valet and calls the service 'himself.' My measure: what can he COMMAND in his own house? Freedom is self-overcoming, or it is upholstery." }
                    ]
                },
                {
                    theme: "The Missing Dimension",
                    exchanges: [
                        { speaker: "rousseau", text: "Then hear the grief under my arithmetic, gentlemen: I measured citizen-freedom because I never once possessed the other kind. Suspicious, aching, dependent on patrons and applause - I wrote the Social Contract in other men's guest houses. The free republic was my prosthesis. Friedrich is not wrong about the inner house. I could not afford it." },
                        { speaker: "locke", text: "An honest entry, Jean-Jacques, and it steadies my hand for one of my own: my fences have sheltered masters as readily as men. I wrote a proviso - enough, and as good, for others - and lived on investments I did not inspect closely. The boundary honored is only as clean as what it encloses. Law is freedom's grammar. Not, I concede, its poetry." },
                        { speaker: "mill", text: "Then I will enter the third omission. My harm principle guards the door and says nothing of whether anyone knocks. Liberty gave me space; it was Harriet who made the space inhabited. A freedom of uninterrupted solitude, gentlemen, I have tried. It is called being left alone, and it is not the same thing." },
                        { speaker: "nietzsche", text: "And mine, since we are settling accounts by lamplight: I preached self-mastery from rented rooms, mastered migraines, and commanded a household of one. The free spirit requires friends to be free AMONG - I wrote letters all my life to prove it, and posted them to the future. Four freedoms, each bought with the coin of the others. The ledger does not balance. It rhymes." }
                    ]
                }
            ],
            finale: "Four measures laid side by side in the lamplight - none sufficient, none retracted, all four signed.",
            resolution: "E minor seventh - freedom in the wistful key. Fence, franchise, open door, mastered house: each man built the dimension he lacked most. The chord holds all four, tenderly, and resolves into none of them."
        },

        'quartet_B_D_F_G': {
            philosophers: ["nietzsche", "locke", "voltaire", "mill"],
            title: "The Liberal Tradition and Its Critic",
            arendtAppears: false,
            preamble: "Three architects of liberalism, one demolition consultant - and a chord that cannot stay where it is.",
            movements: [
                {
                    theme: "The Tradition States Its Case",
                    exchanges: [
                        { speaker: "locke", text: "The foundation, gentlemen, since I poured it: government by consent, toleration by right, property by labor. Modest materials - but observe what stands on them: every parliament that outlived its king." },
                        { speaker: "voltaire", text: "And I supplied the ventilation, John - without free air the finest foundation grows mold. Écrasez l'infâme was pest control, nothing loftier. A liberal order is one where the fool who calls me a fool tonight prints it tomorrow, and we dine on Thursday." },
                        { speaker: "mill", text: "And I, arriving late, wrote the maintenance manual. Consent decays into custom, toleration into indifference - liberty must be EXERCISED, gentlemen, like a limb. Hence my whole doctrine in one line: the worth of a state, in the long run, is the worth of the individuals composing it." },
                        { speaker: "nietzsche", text: "*a single organ note, held* How sturdy. How ventilated. How maintained. And WHOM does it produce, this machinery running at last as designed? I have seen him - the last man, who blinks. 'We have invented happiness,' he says, and blinks. Your cathedral of rights, and inside it, a man with no chaos left in him, no star to give birth to. Your tradition does not fail, gentlemen. It SUCCEEDS. That is my entire indictment." }
                    ]
                },
                {
                    theme: "The Chord Demands",
                    exchanges: [
                        { speaker: "voltaire", text: "Then improve our tenant, Friedrich, but touch the house and I recall the Bastille's interior décor. Your higher man has historically arrived on horseback, requisitioning." },
                        { speaker: "locke", text: "Yet mark, Monsieur - we cannot simply dismiss him. My consent presumes men worth consulting; a consenting herd is Friedrich's point wearing my vocabulary. The critic has found a room I left unbuilt: what the free man is FOR." },
                        { speaker: "mill", text: "That room was my nightmare before it was your indictment, Friedrich - I wrote it as the despotism of custom, mankind ceasing to be progressive from sheer comfort. So build it WITH us: liberty as the greenhouse of exactly the excellence you demand. Genius needs an atmosphere of freedom - your Overman suffocates in your own barracks." },
                        { speaker: "nietzsche", text: "And there, John Stuart, you almost seduce me - the one Englishman I would spare! Keep your greenhouse, then. But know what you have conceded: liberalism cannot rest in itself; it is a BRIDGE or it is a barn. Your tradition survives only leaning toward what exceeds it. Lean, gentlemen. The chord is already leaning." }
                    ]
                }
            ],
            finale: "The dominant seventh hangs, aching for a tonic no one in the room can supply alone - and everyone hears where it must go.",
            resolution: "A dominant seventh: the chord that cannot stay, only lead. Liberalism resolved and satisfied is the last man's lullaby; kept leaning toward an excellence it cannot decree, it remains music. The ache is load-bearing."
        },

        'quartet_B_E_F_G': {
            philosophers: ["nietzsche", "rousseau", "voltaire", "mill"],
            title: "Culture and Critique",
            arendtAppears: false,
            preamble: "Four men bite the hand that taught them to write - and take careful notes on each other's teeth.",
            movements: [
                {
                    theme: "The Reports",
                    exchanges: [
                        { speaker: "voltaire", text: "My report is brief, gentlemen, and profitable: our culture believes absurdities, and therefore commits atrocities - I have traced the supply chain personally. Superstition upstream, Saint Bartholomew downstream. The correction is also brief: laughter, applied at the source, daily." },
                        { speaker: "rousseau", text: "Mine runs longer, Monsieur, because the disease does. I arrived in Paris and watched a civilization perform itself: wit without warmth, friendship by subscription, men so polished no one could find them. Your laughter is not upstream of that - it IS that. The atrocity begins where sincerity dies." },
                        { speaker: "mill", text: "My district reports a quieter malady: nothing so vivid as massacre or masquerade - merely conformity, settling like coal dust. Opinions worn like hats, lives lived as apologies. Where Monsieur finds cruelty and Jean-Jacques performance, I find something worse, because voluntary: persons shrinking into 'one does' and 'one does not.'" },
                        { speaker: "nietzsche", text: "And my report subsumes all three, with citations. Cruelty, masquerade, coal dust - symptoms, gentlemen, of one condition: ressentiment. A culture that could not have what is noble redefined nobility as a disease, then prescribed itself as the cure. You are describing the sickroom's furniture. I have identified the patient - and I am ALSO the fever chart." }
                    ]
                },
                {
                    theme: "The Critics Examined",
                    exchanges: [
                        { speaker: "rousseau", text: "Then let us examine the examiners, since Friedrich volunteers. Every line I wrote against society was written FOR its applause - I denounced letters in a prize essay and wept over my own reviews. The critic of performance, performing. I say it before Voltaire can." },
                        { speaker: "voltaire", text: "Too late, Jean-Jacques - I have said it for twenty years, and charged less. But turnabout: I mocked fanaticism from a château staffed by its beneficiaries; I ridiculed power and banked its pensions. Culture pays its critics in the very coin they audit. There is my report's missing appendix." },
                        { speaker: "mill", text: "Mine as well, gentlemen: I indicted conformity in prose so scrupulously balanced that Parliament mistook it for agreement. The critic of custom, punctual to a fault. And yet - here is the strange comfort - our compromised reports were READ. The culture keeps its accusers on salary. Why?" },
                        { speaker: "nietzsche", text: "Because, John Stuart, a culture is precisely the animal that needs its own bite! A people that cannot digest its critics into nourishment is already a corpse in ceremonial dress. We four are not the culture's enemies; we are its metabolism. It made us sharp, we keep it living - and neither party will ever admit the arrangement aloud. Except, apparently, tonight." }
                    ]
                }
            ],
            finale: "Four reports filed against the culture - which binds them in leather, shelves them with honors, and grows.",
            resolution: "E minor, the critics' key: wistful, filial, unresolved into blame. They flayed the culture that fed them, and the flaying fed it. Critique is how a civilization loves itself with a straight face."
        },

        'quartet_C_D_E_G': {
            philosophers: ["hobbes", "locke", "rousseau", "mill"],
            title: "The Social Contract Evolved",
            arendtAppears: false,
            preamble: "Why do we stay together? Fear, trust, regret, and hope compare leases on the same crowded house.",
            movements: [
                {
                    theme: "Why We Stay",
                    exchanges: [
                        { speaker: "hobbes", text: "The original lease, gentlemen, in my hand: we stay because outside is worse. Fear is an honest landlord - collects on time, never flatters. Every clause since has been renovation; mine is the roof." },
                        { speaker: "locke", text: "A roof, Thomas - but men do not live in roofs. My clause added the reason anyone signs willingly: the house protects what each brought to it - his labor, his conscience, his say in the household rules. Fear herds men into caves. Trust builds streets." },
                        { speaker: "rousseau", text: "And my clause is the one nobody wanted notarized: we stay because we are RUINED for solitude - softened, entangled, grown into one another like roots under a shared wall. I signed under protest and weep at renewals. But I signed. The heart is a co-signatory." },
                        { speaker: "mill", text: "Then permit the late amendment, drafted after your centuries of tenancy: we stay for what only the crowded house makes possible - the collision of minds, the division of labors and of sympathies, the fact that no one discovers who he is in an empty room. We stay, in short, because leaving would be smaller." }
                    ]
                },
                {
                    theme: "The Renewal",
                    exchanges: [
                        { speaker: "locke", text: "Then observe what we hold, Thomas: four different signatures, one standing house. And the miracle you never priced - the lease has been AMENDED for three centuries without burning the building. That was my wager against you, and I believe I have won it slowly." },
                        { speaker: "hobbes", text: "Won it under a roof that never once blew off - grant the roof its dull victory. But I concede this much; enter it in the minutes: I built for tenants who would merely refrain from murder. They have instead put up bookshelves. The house exceeded its architect. Buildings do." },
                        { speaker: "rousseau", text: "Then let an old tenant say it plainly, since the roof and the fences have made their peace: what began as shelter has become - I use the word carefully, gentlemen - a HOME. Not Eden; the garden is lost, and I have stopped digging for the gate. But company in exile, honestly kept, is no small clause." },
                        { speaker: "mill", text: "Then let the amendment stand as our accord: the contract is not a document but a practice - renewed each time a tenant is heard, revised each time one dissents, and roomier, we may hope, with every generation of signatures. I move we adopt it. Seeing four hands, gentlemen - carried." }
                    ]
                }
            ],
            finale: "Four signatures on one renewing lease - fear's roof, trust's walls, the heart's hearth, and a door that opens outward.",
            resolution: "C major with an added ninth: genuine accord, plus one bright tone of the not-yet. They stay - fear, trust, love, and hope co-signing - and the added note is next year's tenant, already expected."
        },

        'quartet_C_D_F_G': {
            philosophers: ["hobbes", "locke", "voltaire", "mill"],
            title: "The Making of the Modern State",
            arendtAppears: false,
            preamble: "Order, rights, light, and restraint: the modern state promises all four. Its draftsmen check the arithmetic.",
            movements: [
                {
                    theme: "The Promises",
                    exchanges: [
                        { speaker: "hobbes", text: "The first promise is mine and remains the mortgage on all others: protection. A state that cannot keep its subjects alive keeps no other appointments. Everything on your agendas, gentlemen, is scheduled inside my peace." },
                        { speaker: "locke", text: "The second promise limits the first, Thomas, or the first devours the calendar: protection OF something - life, liberty, estate - and by consent. A state that guards its subjects as a farmer guards cattle has kept your promise and broken mine." },
                        { speaker: "voltaire", text: "The third promise is candor, gentlemen - mine by adverse possession, no minister having claimed it. The modern state operates in daylight or it operates a dungeon with stationery. Publish the budgets, the trials, the salaries; a government embarrassed by arithmetic is confessing." },
                        { speaker: "mill", text: "And the fourth promise is restraint - the strangest of the four, being a promise NOT to act. Past the prevention of harm, the state's help is a trespass with good references. I ask of every bureau what I ask of every benefactor: did anyone ring for you?" }
                    ]
                },
                {
                    theme: "The Arithmetic",
                    exchanges: [
                        { speaker: "voltaire", text: "Now audit the interactions, for the promises dine at each other's expense. Thomas's protection, fully funded, buys my daylight a curfew. Every clerk of order I have met considers candor a security risk - usually his own." },
                        { speaker: "locke", text: "And restraint against protection, Monsieur - the oldest crossfire. Emergencies enlarge the first promise and suspend the other three; I have watched trustees discover the house is easiest to guard with the household confined to it. Hence my remedy of last resort, which Thomas will now denounce." },
                        { speaker: "hobbes", text: "I will, and briefly: your remedy dissolves the government whenever the governed feel dissolved. But I have my own entry for the audit, priced honestly - a protection never questioned becomes a protection racket. The sword, unwatched, invoices whom it pleases. I said men need a common power. I never said the power needed no arithmetic." },
                        { speaker: "mill", text: "Then the sum, gentlemen, and it will not total: four promises, each true, each unlimited only at the others' expense. The modern state is not a solved equation but a standing negotiation - order against right, light against secrecy, help against trespass - and its citizens are the arithmetic, done daily or done wrong." }
                    ]
                }
            ],
            finale: "Four promises pinned to one charter, pulling four directions - the document holds precisely because the tension does.",
            resolution: "Suspended - the chord of pending business. The modern state is never finished being founded: its four promises balance only in motion, and they stay honest exactly as long as the audit stays open."
        },

        'quartet_C_E_F_G': {
            philosophers: ["hobbes", "rousseau", "voltaire", "mill"],
            title: "Security, Nature, Reason, Freedom",
            arendtAppears: false,
            preamble: "Four first principles, each claiming the downbeat. The measure begins anyway.",
            movements: [
                {
                    theme: "The Claims of Priority",
                    exchanges: [
                        { speaker: "hobbes", text: "Security first, gentlemen, by the logic of prerequisites: the dead hold no principles. Before your nature walks, your reason publishes, or your freedom experiments, someone must guarantee the walker, the press, and the laboratory a tomorrow. I am not first by merit. I am first by clock." },
                        { speaker: "rousseau", text: "The clock lies, Thomas - nature was first by BIRTH. Before your gates and guarantees there was the body that needed neither: sound, self-sufficient, pitying. Security of what, if the thing secured is already deformed? You bolt the door of a house whose tenant died in the fitting rooms." },
                        { speaker: "voltaire", text: "Chronology twice over, gentlemen, and both irrelevant - the question is not what came first but what CORRECTS the others. That is reason, and I demonstrate: Thomas, your security, unexamined, garrisons itself; Jean-Jacques, your nature, unexamined, is a memoir. Reason is the one principle at this table that can audit the table." },
                        { speaker: "mill", text: "And yet, Monsieur, an audit needs a client. Security for whom, nature toward what, reason in whose service? Freedom is my candidate - not as eldest but as PURPOSE. The others are scaffolding, and scaffolding that outlives its building is called a cage. I am content to be last, gentlemen. Ends usually are." }
                    ]
                },
                {
                    theme: "The Downbeat That Never Comes",
                    exchanges: [
                        { speaker: "rousseau", text: "Then hear what your orderings do to each other in practice. John Stuart, I have seen your 'purpose' from below: freedom crowning a man too hungry to use it is a paper hat. Until the body and the heart are restored, your end arrives at an empty address." },
                        { speaker: "voltaire", text: "And I have seen YOUR restoration prescribed, Jean-Jacques - by men who decided what nature intended and enforced the intention. Every principle at this table, granted the downbeat, conducts the rest at gunpoint. Yes, even mine. Reason unchecked becomes a tribunal. I have watched it powder its wig." },
                        { speaker: "hobbes", text: "Then note the curiosity, gentlemen: each principle is poison as sovereign and medicine as minister. My security serves; enthroned, it embalms. The truth is disagreeable to all four of us equally - the cabinet governs, and the crown stays empty." },
                        { speaker: "mill", text: "An empty crown, Thomas - you of all men proposing it! Then let the measure begin without a downbeat: security keeping watch, nature keeping conscience, reason keeping accounts, freedom keeping the destination - and each keeping, above all, the others off the throne. It is not harmony, gentlemen. It may be government." }
                    ]
                }
            ],
            finale: "Four principles circle an empty throne, each guarding it - from the other three, and from itself.",
            resolution: "Suspended: no principle takes the downbeat, and the music runs on the waiting. First things refuse to come first - a polity is four claims held in mid-air, and the holding, sustained, is the state."
        }
    }
};
