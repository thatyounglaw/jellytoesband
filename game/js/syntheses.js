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
            title: "What Was Enlightenment?",
            arendtAppears: false,
            preamble: "Three lamps of one century, hung too close together - the Age of Reason argues over what it was for.",
            exchanges: [
                { speaker: "voltaire", text: "*raising a glass* To the Enlightenment, gentlemen - we made superstition ridiculous and reading dangerous. John, your gentle treatises began it; I merely added the jokes that got them past the customs houses." },
                { speaker: "rousseau", text: "You toast an age that polished men like silverware, Voltaire - brighter every year, and colder. Your progress taught us to shine for one another and to rot alone. I wrote against your party, not against the human race." },
                { speaker: "locke", text: "You quarrel like heirs over an estate neither has inventoried. Jean-Jacques, the understanding enters the world a white paper - if men are corrupt, ask what was written on them, and by whom. That is not despair; that is a curriculum." },
                { speaker: "voltaire", text: "There he is - the tutor of Europe, assigning homework at the apocalypse. Very well: John supplies the paper, Jean-Jacques the tears, and I the ink. What a book we might have been, had we ever agreed on the title." }
            ],
            climax: "Three adjacent notes, one crowded century: the Enlightenment discovers it was never a movement, only a quarrel with excellent lighting.",
            resolution: "No chord - three neighbors on the scale, too close to harmonize, too close to part. The Enlightenment was never a doctrine. It was this: the argument itself, kept loud enough to read by."
        },

        'trio_D_E_G': {
            philosophers: ["locke", "rousseau", "mill"],
            title: "The Inheritance of Liberty",
            arendtAppears: false,
            preamble: "Grandfather, wayward son, and careful heir read the will together. The estate is freedom itself.",
            exchanges: [
                { speaker: "locke", text: "The bequest, plainly: men are born free and equal, government is their servant on good behavior, and rebellion is the appeal to heaven when it forgets. Handle the doctrine gently, gentlemen. It was expensive." },
                { speaker: "rousseau", text: "Gently! John, your freedom is a property deed with a garden attached. Mine is the general will - yes, I wrote that a man may be forced to be free. You flinch. But what are your own laws, if not the majority forcing the outvoted to keep a promise?" },
                { speaker: "mill", text: "Forgive me, Jean-Jacques - I hesitate to correct my favorite paradox - but 'forced to be free' is how every inquisitor has introduced himself. I ask one boundary only: over himself, over his own body and mind, the individual is sovereign." },
                { speaker: "rousseau", text: "And I have seen your sovereign individuals, John Stuart - each free, each alone, each comparing himself to death in the mirror of the others. You fence a man off from tyranny and call the paddock liberty." },
                { speaker: "mill", text: "Better a paddock with a gate he may open than a chorus he may not leave. Though I grant you this much, and it costs me: liberty says nothing about what he should sing." }
            ],
            climax: "Three liberties, one lineage: the deed, the chorus, and the fence - each calling the other two captivity.",
            resolution: "No chord binds the heirs - liberty was never one note. It descends the way estates do: quarreled over, subdivided, and worth more to each inheritor because the others still press their claim."
        },

        'trio_D_F_G': {
            philosophers: ["locke", "voltaire", "mill"],
            title: "The Public Sphere",
            arendtAppears: true,
            preamble: "Three architects of free speech convene - and a witness asks what all the talking was for.",
            exchanges: [
                { speaker: "locke", text: "Let us proceed in order. Expression is the traffic of the understanding, and government has no more business in it than in a man's prayers. I made that case for toleration once. I see no reason to widen the exceptions." },
                { speaker: "voltaire", text: "Order? John, speech is not traffic, it is fencing! I swore to defend to the death a man's right to say what I despise - and posthumously I find the offer much easier to honor. A free tongue exists to draw blood from thrones." },
                { speaker: "mill", text: "And - forgive me, sir, you will dislike this - from your own positions too. If all mankind minus one were of one opinion, silencing that one would rob the race. The heretic is not truth's enemy, gentlemen. He is its supply line." },
                { speaker: "voltaire", text: "*applauding softly* The Englishman defends my hecklers. I have never felt so protected and so insulted at once." }
            ],
            arendtEntry: {
                intro: "The house lights rise a little, as if the room remembered it was a theater - and that theaters require an audience. A woman steps out of the wings.",
                line: "You have perfected the right to speak, gentlemen, and said nothing of the place to stand. I watched a country full of private opinions fall in perfect silence - every citizen free to think, none able to appear. Speech without a public realm is a letter with no address."
            },
            climax: "The right to speak stands defended on every side - then the floor beneath it is asked to show its permit.",
            resolution: "No chord, and no chorus either - that is the point. A public is not agreement. It is the space where speakers stay visible to one another, and the arguing is what keeps it open."
        },

        'trio_E_F_G': {
            philosophers: ["rousseau", "voltaire", "mill"],
            title: "The Sound of the People",
            arendtAppears: true,
            preamble: "One voice, a thousand voices, or the one voice the thousand hate - what does 'the people' actually sound like?",
            exchanges: [
                { speaker: "rousseau", text: "When a people deliberates rightly, gentlemen, it speaks as one - not the will of all, that selfish arithmetic, but the general will itself. A true republic sounds like a single sustained chord." },
                { speaker: "voltaire", text: "A single chord held forever, Jean-Jacques, is what musicians call a drone and prisoners call a sentence. I have visited unanimous nations. The unanimity was purchased, and the receipts were written in ash." },
                { speaker: "mill", text: "I side with the noise - apologetically, as always. A democracy is not the people's voice, Jean-Jacques; it is the people's hearing. And it goes deaf from the inside, beginning with the voice it likes least." },
                { speaker: "rousseau", text: "You both mistake me with suspicious ease! I never said silence the many - I said the many must ask the right question. 'What is best for us all' - is that tyranny, John Stuart? Or the one sentence your marketplace of chatter never gets around to?" }
            ],
            arendtEntry: {
                intro: "Somewhere offstage a ballot box closes with the sound of a lid. In the quiet afterward, an eighth voice is standing in the aisle.",
                line: "I have watched elections conducted in perfect order over a perfect void. Voting is not the miracle, gentlemen. The miracle is natality - that people can gather and begin something no counting of wills could have predicted. A democracy dies not when the voice fails, but when the beginning does."
            },
            climax: "Voice, noise, and question collapse into a harder demand: not who may speak, but whether anything new can still begin.",
            resolution: "No chord resolves - a crowd never was one note. Democracy is not the people's voice perfected; it is the standing invitation to begin again together, kept open at any volume."
        },

        'trio_A_B_G': {
            philosophers: ["marx", "nietzsche", "mill"],
            title: "The Individual and the Mass",
            arendtAppears: false,
            preamble: "The class, the herd, the citizen: three men count humanity and arrive at three different sums.",
            exchanges: [
                { speaker: "marx", text: "Gentlemen, I present the mass you both dread: it has hands, it has lungs, it built every chair either of you ever theorized in. Twelve to a room by the mill wall - your 'individual' is what the owning class calls itself on Sundays." },
                { speaker: "nietzsche", text: "And 'the masses' is what mediocrity calls itself on Mondays, Karl! I do not fear your workers - I fear what you promise them: everyone equal, everyone comfortable, everyone alike. The last man, unionized. He blinks." },
                { speaker: "mill", text: "I agree with each of you in the worst possible way, so permit me the correction: the danger is neither class nor herd but custom. The mass need not seize a man - it only needs him never to have chosen. Genius breathes in an atmosphere of freedom, and the air is thinning." },
                { speaker: "marx", text: "Thinning for whom, John? Your atmosphere is piped upstairs! Give the weaver the day, the bread, and the schoolroom, then measure your geniuses per acre. Individuality is not the seed of my revolution - it is the harvest." },
                { speaker: "nietzsche", text: "*half-laughing* Hear him, Mill - the materialist promises orchids from a level field. And perhaps, it maddens me, a few. But greatness grows on cliffs, Karl. Flatten the ground and you have abolished the view." }
            ],
            climax: "Three whole steps, no triad: mass, herd, and citizen crowd one another on the scale, each claiming the human future.",
            resolution: "A cluster of neighbors - no chord, no surrender. Yet each keeps the others honest: no mass without persons, no greatness without bread, no individual without the crowd he insists he isn't."
        },

        'trio_A_B_D': {
            philosophers: ["marx", "nietzsche", "locke"],
            title: "Rights, Power, and Revolution",
            arendtAppears: false,
            preamble: "A right, a will, a class: three claims on the future present their credentials.",
            exchanges: [
                { speaker: "locke", text: "Let us begin from what no one can sell: every man has a property in his own person. From that follow life, liberty, estate - rights older than any parliament, and sturdier than either of your storms." },
                { speaker: "nietzsche", text: "Older than parliament! John, your 'nature' is a lawyer's ghost story. Rights are not discovered like comets - they are imposed like taxes, by whoever commands the strength to collect. At least a tax admits what it is." },
                { speaker: "marx", text: "For once the madman audits correctly! Your natural rights were born stamped 'bourgeois,' Locke - the freedom to buy, the equality of the contract, the sacred fence. But mark this, Friedrich: power is no genius's whim. It is a class's position. Your supermen keep turning out to own factories." },
                { speaker: "locke", text: "Gentlemen, you have jointly proven that my rights can be stolen by the strong and rented by the rich. I concede the crimes. Now tell me - in which court do you propose to try them, once you have burned the law?" }
            ],
            climax: "Rights unmasked as power, power unmasked as property - and one calm question about what remains to appeal to.",
            resolution: "No chord underwrites them. A right no power enforces is a prayer; a power no right restrains is a weather. The revolution that forgets either is only the forecast."
        },

        'trio_A_B_E': {
            philosophers: ["marx", "nietzsche", "rousseau"],
            title: "The Sick Animal",
            arendtAppears: false,
            preamble: "Three physicians agree the patient is civilization. The argument is over the disease - and whether to want a cure.",
            exchanges: [
                { speaker: "rousseau", text: "Examine him, gentlemen - man, born free, arriving everywhere in chains. I traced the infection to its source: the first fence, the first 'mine,' the first neighbor's applause. We were well, and we made ourselves sick." },
                { speaker: "marx", text: "Half a diagnosis, Jean-Jacques - the better half, I grant. But the sickness is not 'society.' It is this society. Property is not a fall from Eden; it is a stage of production. One does not weep at a stage. One exits it." },
                { speaker: "nietzsche", text: "Physicians! You are two patients holding stethoscopes. Of course man is sick - he is the sick animal, and that is his promise! From exactly this pus grew everything interesting about us. I would not cure mankind, gentlemen. I would see whether it can convalesce upward." },
                { speaker: "rousseau", text: "*gathering his coat to leave* Convalesce on what, Friedrich? A creature that has forgotten health cannot even name his fever. *pausing at the door* And yet you both keep talking to me. Sick men seeking company. Perhaps that is the last trace of what we were." }
            ],
            climax: "Diagnosis complete, prescriptions incompatible - and the patient, as ever, is left waiting in the next room.",
            resolution: "A suspended second - the chord that declines to fall ill or get well. The cure is postponed, and the postponement is honest: whatever health would be, no one in this room has ever seen it."
        },

        'trio_A_B_F': {
            philosophers: ["marx", "nietzsche", "voltaire"],
            title: "Three Hammers",
            arendtAppears: false,
            preamble: "Three demolition men meet in the rubble of throne and altar, each certain the others stopped swinging too soon.",
            exchanges: [
                { speaker: "voltaire", text: "Admire the site, gentlemen. Europe, when I found it, was a cathedral with a dungeon attached; I mocked until the mortar loosened. Écrasez l'infâme - and observe that I crushed it with a quill. Elegance in demolition is knowing what to leave standing." },
                { speaker: "nietzsche", text: "And there is your confession, Voltaire - what you left standing! You razed God's house and kept His housekeeping: pity, equality, the little virtues still on the shelf. You killed Him and never buried Him. His shadow runs your republic of letters." },
                { speaker: "marx", text: "Shadows, houses - you quarrel over wallpaper! Religion is the sigh of the oppressed creature, the opium of the people; the criticism of heaven ends so the criticism of earth can begin. Take your hammers off the steeple, gentlemen, and swing at the counting-house beneath it." },
                { speaker: "voltaire", text: "*examining his quill* Curious instrument, Karl - it has toppled more bishops than your hammer has bankers. But by all means, strike your counting-house. I shall bring the wit, Friedrich the thunder, and we may finally learn which wall was load-bearing." }
            ],
            climax: "Steeple, shadow, counting-house: three targets, one building - and nobody has read the architect's plans.",
            resolution: "No chord - wreckers keep no common key. Yet the old order fell to all three blows in sequence: laughed at, unmasked, priced. Whatever rises next inherits the question none of them answered: what was holding it up?"
        },

        'trio_A_C_D': {
            philosophers: ["marx", "hobbes", "locke"],
            title: "Leviathan, Trustee, Committee",
            arendtAppears: true,
            preamble: "Savior, servant, or syndicate? Three men size up the state - and someone who watched one become total takes notes.",
            exchanges: [
                { speaker: "hobbes", text: "Definitions first, gentlemen. The state is an artificial man, built because the natural ones kept killing each other. Call it what you please - salvation is merely the invoice marked paid." },
                { speaker: "locke", text: "A trustee, Thomas, not a savior - the distinction matters to those of us who read before signing. Government holds power on trust, for the preservation of life, liberty, and estate. Turn predator, and the trust dissolves - the people may appeal to heaven." },
                { speaker: "marx", text: "Trustee! Thomas at least drew his monster with the teeth showing. Your neutral magistrate, John, is the executive committee for managing the affairs of the whole bourgeoisie - I published the minutes. The state does not referee the fight over property. It is the prize." },
                { speaker: "hobbes", text: "And when your class dissolves it, Karl - who collects the taxes in paradise? I ask as an actuary. The office of sovereign has never once stood vacant. Only contested." }
            ],
            arendtEntry: {
                intro: "Filing cabinets - that is what the silence suddenly sounds like. Rows of them. A woman who spent years reading what states file about people steps into the light.",
                line: "You dispute what the state is for, gentlemen. I watched one settle the question by becoming everything. It did not protect, or serve, or manage - it moved, perpetually, and every citizen became a file. Judge a state by one measure: whether two people can still meet in it, unwatched, and begin something."
            },
            climax: "Leviathan, trustee, committee - three theories of the state meet the state that had no theory, only motion.",
            resolution: "No chord - the state never harmonizes; it is only tuned: by fear, by trust, by ownership. And every tuning is tested the same way - by the space it leaves between two citizens with an idea."
        },

        'trio_A_C_F': {
            philosophers: ["marx", "hobbes", "voltaire"],
            title: "The Anatomy of Power",
            arendtAppears: false,
            preamble: "The sword, the purse, and the punchline: three unsentimental men compare notes on what power really is.",
            exchanges: [
                { speaker: "hobbes", text: "Power, gentlemen, is present means to obtain future apparent good - I defined it without blushing, which is more than most philosophers manage. Men pursue it perpetually, ceasing only in death. Deny this and you have already lost the negotiation." },
                { speaker: "voltaire", text: "Oh, I never deny it, Thomas - I dine with it. Field research your Leviathan lacked. Power is vain, and vanity has one fatal allergy: laughter. I have watched a well-placed couplet do what your covenants could not - make a king check whether his crown was on straight." },
                { speaker: "marx", text: "You describe the crown and miss the mint! Power is not appetite, Thomas, nor vanity, Voltaire - it is position. Who owns the field owns the harvest; who owns the harvest owns the parliament, the pulpit, and the theater. Your king was always somebody's tenant." },
                { speaker: "hobbes", text: "A tenant with an army. And yet - *a pause, quite out of character* - I concede that the ledger and the jest both move men who never saw a sword. Power is more plural than my geometry allowed. There. England may mark the date." }
            ],
            climax: "Sword, purse, and punchline discover, to their mutual alarm, that they are describing one anatomy from three sides.",
            resolution: "F major - and none of them saw the accord coming. Power is appetite, position, and performance at once; the tyrant needs all three, which is why all three of these men frightened tyrants."
        },

        'trio_A_D_E': {
            philosophers: ["marx", "locke", "rousseau"],
            title: "Property and Its Discontents",
            arendtAppears: false,
            preamble: "Three men stand at a fence: one built it, one mourns it, one is measuring it for demolition.",
            exchanges: [
                { speaker: "locke", text: "The principle is simple enough for honest men: mix your labor with the earth and the result is yours - provided, mark my proviso, there is enough and as good left for others. Property is not the enemy of the common. It is the common, improved." },
                { speaker: "rousseau", text: "Your proviso, John! The most expensive footnote in history - cited by every landlord, honored by none. The first man who fenced a plot and said 'this is mine' found a species simple enough to believe him. Your treatise arrived a century later, to notarize the theft." },
                { speaker: "marx", text: "And I arrived to serve the eviction notice. You are both right, which is what makes the case beautiful: labor DOES found property, John - and there is the indictment, Jean-Jacques, for the laborer owns nothing and the owner labors not. The expropriators will be expropriated." },
                { speaker: "locke", text: "So history holds the deed in escrow. Very well, Karl - but escrow wants a trustee. When your revolution gathers the harvest, the old question will knock at the new barn: whose hands, whose bread?" }
            ],
            climax: "The fence stands; the title is contested three ways - labor's claim, memory's grief, history's writ - and no clerk will close the case.",
            resolution: "A suspended fourth, held over the fence line, refusing to settle. Property has no cadence: every generation reopens the deed - and the reopening is the only clear title anyone has ever held."
        },

        'trio_A_D_F': {
            philosophers: ["marx", "locke", "voltaire"],
            title: "The Unlit Rooms",
            arendtAppears: false,
            preamble: "Two men lit the eighteenth century. A third arrives holding the gas bill.",
            exchanges: [
                { speaker: "voltaire", text: "We did glorious work, John, admit it. When we began, men were broken on the wheel for a psalm sung off-key; when we finished, they merely lost their pensions. That is what progress looks like from inside - smaller funerals." },
                { speaker: "locke", text: "Sound work, if unfinished. We established that the mind is born free of rubble - no innate chains, no hereditary sin of the intellect. What gets written on the white paper afterward, I grant, remains a question of who holds the pen." },
                { speaker: "marx", text: "And there it is, gentlemen: who holds the pen. Your reason stormed heaven and then took a position at a bank. Liberty, property, the freedom of the press you could afford to own - you emancipated man in the abstract and hired him in the concrete." },
                { speaker: "voltaire", text: "*for once, no smile* He is not wrong, John. I mocked the priests and flattered the brokers - Ferney ran on good rents. We lit the house, Karl. We never asked who would be made to carry the lamps." }
            ],
            climax: "The Enlightenment's inventory is read aloud: minds freed, thrones trimmed, and one omission that grew a century tall.",
            resolution: "D minor - accord in a falling light. All three sign the finding: the light was real, and it stopped at the property line. The heirs of reason still owe the unlit rooms."
        },

        'trio_A_D_G': {
            philosophers: ["marx", "locke", "mill"],
            title: "Liberty and Equality",
            arendtAppears: false,
            preamble: "Freedom and equality claim the same address. Three surveyors attempt the boundary; it moves as they draw it.",
            exchanges: [
                { speaker: "locke", text: "Equality I granted at the foundation, gentlemen: no man born saddled, none born booted and spurred. Equal in rights - thereafter industry differs, and so must estates. Level the outcomes and you must first confiscate the liberty that produced them." },
                { speaker: "mill", text: "And yet, sir - I say this as your grateful heir, which makes it worse - a right one cannot afford to exercise is a portrait of a right. I ended by calling myself a socialist of a qualified sort. It cost me several friendships and clarified the remainder." },
                { speaker: "marx", text: "Of a qualified sort! John Stuart wades to the ankles and files the hesitation as swimming. The liberty to sell yourself to whichever master bids - your freedom and your equality quarrel, gentlemen, because both are owned. Abolish the owning and the quarrel closes." },
                { speaker: "locke", text: "Closes - or passes to your commissars with the fences repainted, Karl? I have watched power change hands many times. I have never once watched it change appetite." }
            ],
            climax: "Liberty priced, equality armed - and the survey suspended with the boundary markers still in dispute.",
            resolution: "A suspended fourth: freedom and equality lean into each other, and neither resolves. Perhaps they never do - every just arrangement is the same suspension, held longer and tuned finer."
        },

        'trio_A_E_F': {
            philosophers: ["marx", "rousseau", "voltaire"],
            title: "The Revolution's Parents",
            arendtAppears: false,
            preamble: "Two quarreling godfathers of 1789 - and the man who audited what their revolution actually delivered.",
            exchanges: [
                { speaker: "voltaire", text: "They carried me to the Panthéon through weeping crowds, Jean-Jacques - then carried you in across the aisle, spoiling the acoustics. Our century lit the fuse of reason. We may be pardoned for not guessing how much of the explosion would be in prose." },
                { speaker: "rousseau", text: "They read you in the salons, Voltaire. They read me in the streets. When the Bastille fell it was not your epigrams they shouted - it was the sovereign people, the general will, my wounded heart made civic. The Revolution was my book with the pages on fire." },
                { speaker: "marx", text: "And what a bonfire - I studied the ashes professionally. Your revolution beheaded the landlord and crowned the creditor: liberty, equality, fraternity, followed by the invoice. Men make their own history, but not as they please - 1789 wore Roman costume over a merchant checking his watch." },
                { speaker: "rousseau", text: "*flaring* Then blame the merchants, not the dream! Or will your own revolution arrive without borrowed clothes, Karl?" },
                { speaker: "marx", text: "Mine has a tailor, Jean-Jacques: history. But your book stays on my shelf. An arsonist must honor the man who invented the match." }
            ],
            climax: "Three parents examine the child of revolution: it has Voltaire's tongue, Rousseau's heart, and, unmistakably, a merchant's hands.",
            resolution: "No chord - revolutions never inherit cleanly. The wit, the wound, and the ledger each disowns the outcome and claims the intention. The child keeps both birthdays and neither promise."
        },

        'trio_A_E_G': {
            philosophers: ["marx", "rousseau", "mill"],
            title: "The Social Question",
            arendtAppears: false,
            preamble: "'Society must be reorganized.' Three men agree on the sentence, then go to war over subject, verb, and object.",
            exchanges: [
                { speaker: "rousseau", text: "Begin where I began, gentlemen: society is a contract forged backwards - drafted by the rich, ratified by the frightened, and titled justice. Reorganize? Refound! Each of us under the supreme direction of the general will - a union as total as it is free." },
                { speaker: "mill", text: "Total and free, Jean-Jacques - I have spent a career watching those two words circle each other with knives. I would reorganize more modestly: protect the experiment. Let a hundred ways of living compete, and society improves as knowledge does - by contradiction, not command." },
                { speaker: "marx", text: "Experiments! John, the workhouse was an experiment, and the ten-hour day was 'contradicted' for fifty years by men who owned the journals of contradiction. And Jean-Jacques - a general will voted between shifts belongs to whoever owns the mill. Neither of you asks the vulgar question: who eats first?" },
                { speaker: "mill", text: "It is not vulgar, Karl - it is the question, and I concede it without reservation. My reservation is smaller and permanent: when your class eats first, someone must still be free to report the menu." }
            ],
            climax: "Refound it, reform it, seize it - while beneath the debate the older question sets the table: who eats, who serves, who says grace.",
            resolution: "No chord - the social question has never once been sung in tune. But the lines braid: bread without liberty is a barracks, liberty without bread is a joke, and both without each other are someone else's banquet."
        },

        'trio_A_F_G': {
            philosophers: ["marx", "voltaire", "mill"],
            title: "Who Sets the Type",
            arendtAppears: false,
            preamble: "Free thought, free action, free lunch: three liberties inspect one another's price tags.",
            exchanges: [
                { speaker: "voltaire", text: "Begin with the tongue, gentlemen - free it and the rest follows. I ran a one-man free press against a continent of censors and finished ahead. Thought is the only contraband no customs officer has ever successfully searched." },
                { speaker: "mill", text: "Ahead, sir, and in exile twice - the ledger matters. I tried to build what your daring improvised: a principle. Thought absolutely free; action free to the boundary of harm. Without the second liberty, the first turns ornamental - a nation of bold thinkers, punctually at their desks." },
                { speaker: "marx", text: "Ornamental is generous, John. Your marketplace of ideas rents its stalls! The ruling ideas of every age have been the ideas of its ruling class - the men who own the presses own the opinions. Free thought? First tell me who sets the type." },
                { speaker: "voltaire", text: "*delighted* He is describing my business model. I owned the press, Karl - bought with theater shares and some frankly heroic speculation, I confess it freely. Which proves your point and mine at a stroke: ideas need capital, and capital, heaven help it, needs ideas." }
            ],
            climax: "Tongue, boundary, typesetter - each freedom turns out to be leased from the next, and the rent is past due.",
            resolution: "No chord, three steps ascending - thought, act, means - and each stair rests on the one below. Call no mind free until it can speak, act, and eat in the same week."
        },

        'trio_B_C_D': {
            philosophers: ["nietzsche", "hobbes", "locke"],
            title: "Three Portraits of Man",
            arendtAppears: false,
            preamble: "Man sits for three portraits: a wolf in a truce, a white page awaiting ink, a rope over an abyss.",
            exchanges: [
                { speaker: "hobbes", text: "I measured the sitter, gentlemen: appetite in motion, fear in reserve. Read him generously and you will be robbed; read him as I do and you may, with luck, die indoors. That is the entire service philosophy renders." },
                { speaker: "locke", text: "You sketched him mid-war, Thomas, and sold it as anatomy. My sitter arrives a white paper - no innate wolf, no innate clerk. Furnish his understanding well and he reasons; furnish it with terrors and he becomes your portrait. The likeness proves the painter, not the man." },
                { speaker: "nietzsche", text: "Two frames, one taxidermy! You debate what man IS - the single question that flatters him unforgivably. Man is no portrait, gentlemen; he is a rope, stretched between beast and Overman, over an abyss. Thomas paints the knot behind us. John paints the fraying. Nobody paints the crossing!" },
                { speaker: "hobbes", text: "Ropes, in my experience of English politics, serve chiefly for hanging. Specify your knots with care, Friedrich." }
            ],
            climax: "Beast, blank page, bridge: three likenesses on three easels - and the model has quietly left the room.",
            resolution: "No chord - a semitone grinds inside this trio like doubt inside a definition. Every portrait of human nature is finished from memory, and the sitter is still becoming."
        },

        'trio_B_C_E': {
            philosophers: ["nietzsche", "hobbes", "rousseau"],
            title: "Before Civilization",
            arendtAppears: false,
            preamble: "Before the first city: a war, says one; a garden, says another; a mirror, says the third - and he is looking at both of them.",
            exchanges: [
                { speaker: "hobbes", text: "Before civility, gentlemen, the facts are short - like the lives. No arts, no letters, no society; continual fear, and danger of violent death. I did not visit. The reports sufficed." },
                { speaker: "rousseau", text: "Reports from whom, Thomas - ambassadors? Your savage is a Londoner stripped and shivering: still greedy, still vain, minus only the wig. The true natural man wanted nothing he could not reach and envied no one he could not see. Your war requires an audience. He had none." },
                { speaker: "nietzsche", text: "*circling, amused* A hell without witnesses, a paradise without exits - both drafted by men with pressing political debts. Your 'state of nature' is not a place, gentlemen; it is a mirror sold as a window. Thomas sees his civil war in it. Jean-Jacques, his childhood. Genealogy, not geography!" },
                { speaker: "rousseau", text: "And what do YOU see in the glass, Friedrich? Say it. A creature climbing alone, applauded by nobody - your Overman is your loneliness in costume, as surely as my savage is mine." },
                { speaker: "nietzsche", text: "*a beat - then, delighted* At last, someone plays the instrument back at me! Yes. Every great philosophy is confession; I wrote it and I am not exempt. Welcome to honesty, Jean-Jacques. It is drafty here." }
            ],
            climax: "The window politely shatters: three origins stand revealed as three autobiographies, each notarized as anthropology.",
            resolution: "No chord - the past never harmonizes with those who invent it. Every state of nature is a confession with scenery. Read them as confessions, and they finally tell the truth."
        },

        'trio_B_C_G': {
            philosophers: ["nietzsche", "hobbes", "mill"],
            title: "The Wall, the Garden, the Cliff",
            arendtAppears: false,
            preamble: "Three landscapes for the human animal - each calling the other two uninhabitable.",
            exchanges: [
                { speaker: "hobbes", text: "Order first, gentlemen, and no second item until it is paid for. Behind my wall: arts, letters, commodious building, and philosophers at leisure to despise the wall. Outside it: none of the above, and shortly none of you." },
                { speaker: "mill", text: "I am grateful for the wall, Thomas - genuinely; forgive what follows. But a wall is judged by what grows inside it. Order that merely warehouses men is siege by other means. Security is the soil, not the crop - the crop is individuality, in all its inconvenient varieties." },
                { speaker: "nietzsche", text: "Soil! Crops! The agriculture of the last men! Everything worth the name grows where it should not - the vine on the cliff, the pine in the rock. Thomas would fence the cliff; John Stuart would fit railings and an improving plaque. Danger is not the enemy of excellence, gentlemen. It is the tuition." },
                { speaker: "mill", text: "And those who fall, Friedrich - are they tuition as well? I ask in earnest. Your cliff-school publishes only its survivors." },
                { speaker: "hobbes", text: "*dryly* He knows, Mill. Read his sums again - the falling is the syllabus." }
            ],
            climax: "Wall, garden, cliff - and the unbudgeted question of who is spent in the building of each.",
            resolution: "No chord: safety, flourishing, and greatness refuse a common root. Yet each dies alone - the wall with nothing behind it, the garden unwalled, the cliff unclimbed. The argument is the ecosystem."
        },

        'trio_B_D_E': {
            philosophers: ["nietzsche", "locke", "rousseau"],
            title: "The Authentic Self",
            arendtAppears: false,
            preamble: "Three men hunt the self: one follows the thread of memory, one digs beneath the masks, one insists the quarry must be built.",
            exchanges: [
                { speaker: "locke", text: "The self, gentlemen, is no ghost in the machinery - it is consciousness, stitched through time by memory. You are the man who read my Essay yesterday precisely insofar as you remember reading it. Identity is continuity. I find the solution tidy." },
                { speaker: "rousseau", text: "Tidy as an inventory, John! I wrote my Confessions to reach what your ledger cannot hold - the felt self, the one that blushes in the dark. Memory is not a thread; it is a wound that keeps its own hours. I am not what I recall. I am what I cannot stop recalling." },
                { speaker: "nietzsche", text: "*rapping the tape rack* The archivist and the diarist! One files himself; one weeps over the files. There is no self to FIND, gentlemen - the 'doer' is a fiction added to the deed. You are a sentence still being written. So write - and stop ransacking the early drafts for the author!" },
                { speaker: "locke", text: "A sentence requires a grammar, Friedrich, and grammar is memory. Unremember everything, and your magnificent new self cannot hold a pen two mornings running. Creation borrows its continuity from somewhere. I merely name the lender." }
            ],
            climax: "Thread, wound, draft: the self is audited, confessed, and rewritten - and each account needs the other two to balance.",
            resolution: "No chord underwrites the self - fitting, for a thing part archive, part ache, part authorship. Memory lends, feeling spends, will signs. A person is the account they can never quite settle."
        },

        'trio_B_D_F': {
            philosophers: ["nietzsche", "locke", "voltaire"],
            title: "The Candle and Its Flame",
            arendtAppears: false,
            preamble: "Two servants of reason meet the man who checked its references - on ground that will not stop moving.",
            exchanges: [
                { speaker: "locke", text: "Reason, gentlemen, is the candle of the Lord set up in us - dim, I grant, yet sufficient for our purposes. It cannot survey the whole ocean; it can sound the depths we actually sail. Modest instrument, honest returns." },
                { speaker: "voltaire", text: "Modest! John, your candle burned down the Inquisition's paperwork - allow it some pride. I carried it into every tribunal in Europe: superstition shrieked, fanaticism hissed, and both, you will notice, fear the light. That is testimony enough to what the light is worth." },
                { speaker: "nietzsche", text: "And who lit it? *leaning in* Neither of you asks. I asked what in us wills the truth - and the answer was not reasonable at all. Your logic rides on instinct like a clerk on a tiger, gentlemen. Reason cannot ground itself; the candle cannot examine its own flame. You stand on an assumption and call the wobble bedrock." },
                { speaker: "voltaire", text: "*steadying his glass* Then we wobble, monsieur. But observe: the tiger you diagnose carried John to toleration and me through eighty years of tyrants - while your instinct-riders, I predict, will carry men somewhere considerably darker. A wobbling candle still beats confident midnight." }
            ],
            climax: "The candle examines its own flame and finds no proof, only heat - and the floor of the argument tilts underfoot.",
            resolution: "A diminished chord - every interval equal, no note the root, nothing to stand on. Reason cannot prove reason; the ground was always unstable. They keep the candle lit anyway. That, not certainty, is the enlightenment."
        },

        'trio_B_D_G': {
            philosophers: ["nietzsche", "locke", "mill"],
            title: "Counsel for the Individual",
            arendtAppears: false,
            preamble: "Three advocates, one client: the single human being, versus all collectives whatsoever.",
            exchanges: [
                { speaker: "locke", text: "I shall state the brief, gentlemen. My client enters the world owning himself - his person, his labor, his conscience. Kings, churches, and majorities are latecomers to the property. I ask only that the court read the deed." },
                { speaker: "mill", text: "And I extend the brief past the courtroom, sir, into the parlor. The majority needs no statute to crush a man; a raised eyebrow, repeated ten thousand times, will serve. My client claims his eccentricity, his experiments, his right to be a fool on his own account. Genius is that right, exercised." },
                { speaker: "nietzsche", text: "*astonished, almost wounded* I came to demolish you both - and you have left me nothing to strike! Very well, I raise the claim: my client must not merely OWN himself or EXPRESS himself. He must surpass himself - become who he is! Your deeds and parlors are the nursery, gentlemen. I appear for the adult." },
                { speaker: "mill", text: "Then we differ, Friedrich, remarkably, only in altitude. I defend the ground floor precisely so that someone may build your tower on it." }
            ],
            climax: "Deed, eyebrow, tower - three defenses stack instead of colliding, and the advocates eye one another with deep suspicion.",
            resolution: "G major - genuine accord, to everyone's visible discomfort. The self must be owned, then freed, then surpassed: three storeys of one house. History keeps condemning the building; the firm remains on retainer."
        },

        'trio_B_E_F': {
            philosophers: ["nietzsche", "rousseau", "voltaire"],
            title: "Against Civilization",
            arendtAppears: false,
            preamble: "The wit, the wound, and the hammer take turns denouncing civilization - the only club that would admit all three.",
            exchanges: [
                { speaker: "voltaire", text: "Civilization, gentlemen, is a garden with appalling gardeners. I propose weeding: out with the fanatics, the torturers, the theologians - and let the rest bloom. Jean-Jacques, naturally, proposes burning the garden and issuing everyone a memoir." },
                { speaker: "rousseau", text: "Mock on, Voltaire, watering the flowerbeds of Ferney with your tenants' sweat! The evil is not the gardeners; it is the enclosure. The moment men began living in each other's eyes, they ceased living at all. I never asked to burn the garden. I asked whether anyone remembers planting it." },
                { speaker: "nietzsche", text: "*striding between them* And I bring the soil report! You are both right - hence the hatred. Yes, Voltaire, the garden beats the swamp. Yes, Jean-Jacques, the garden is a cage of glances. Now the third thing: man NEEDS the cage, to have something worth breaking. Civilization is not our home or our fall - it is our chrysalis. The disgrace is only in staying." },
                { speaker: "voltaire", text: "A chrysalis. *sips* I have been called worse, by better. But note who keeps the butterflies in specimen drawers, Friedrich. It is never the caterpillars." }
            ],
            climax: "Weed it, mourn it, molt from it: civilization stands accused by its three most civilized products - and the tritone bares its teeth.",
            resolution: "No chord - a snarl of half-steps with the devil's interval inside. Civilization's harshest critics are its evidence: only a very elaborate cage teaches this much singing about cages."
        },

        'trio_B_E_G': {
            philosophers: ["nietzsche", "rousseau", "mill"],
            title: "The Happiness Experts",
            arendtAppears: false,
            preamble: "Three theories of the good life, proposed by three men the good life declined to visit.",
            exchanges: [
                { speaker: "mill", text: "I must open with a confession, gentlemen. At twenty I asked myself: if all your reforms were achieved this instant, would you be happy? Something in me answered no - and the scaffolding of my life came down. Poetry rebuilt it. So when I say happiness is the end, I mean nothing a calculator ever held." },
                { speaker: "rousseau", text: "Then you glimpsed it, John Stuart - what I knew on the island of Saint-Pierre, drifting in a rowboat: no project, no audience, the water lapping. Happiness is not cultivated - that is your English error. It is what remains when comparing ceases. I held it for six weeks. Then Europe found my address." },
                { speaker: "nietzsche", text: "*softly, for once* Six weeks. I had Sils Maria - certain afternoons, walking, when the pain paused and every thought arrived dancing. I despise only the pursued happiness, the shopkeeper's pension. What visits on the heights is amor fati - loving what is, teeth and all. I sign no peace treaties with existence. But I know the afternoons you mean." },
                { speaker: "mill", text: "Then for once we have argued past each other agreeably. Ask yourself whether you are happy, and you cease to be so - I wrote that. It appears all three of us learned it the same way: by asking." }
            ],
            climax: "Three doctrines of the good life lower their voices - and compare, instead, the rare afternoons each was actually given.",
            resolution: "E minor - the wistful key, and the honest one. Happiness fled all three: the pursuer, the exile, the invalid. What remained was work, afternoons, and the strange sweetness of having asked too much."
        },

        'trio_B_F_G': {
            philosophers: ["nietzsche", "voltaire", "mill"],
            title: "Free Spirits",
            arendtAppears: false,
            preamble: "Nietzsche once dedicated a book to Voltaire. Tonight the estate meets to discuss royalties - with Mill auditing.",
            exchanges: [
                { speaker: "nietzsche", text: "I confess it publicly, gentlemen: I dedicated Human, All Too Human to Voltaire - 'one of the greatest liberators of the spirit.' The one ancestor I ever acknowledged in print. *bowing slightly* Naturally I have regretted it ever since. Liberators become landlords." },
                { speaker: "voltaire", text: "A dedication! And I scarcely dead a century before it arrived - the German post is remarkable. I accept, Friedrich, with one correction: I liberated the spirit FOR something. For tolerance, for Calas, for the man on the wheel. You liberate the spirit the way one opens a birdcage over the open sea." },
                { speaker: "mill", text: "If I may referee two men who would each despise the office - the free spirit needs Voltaire's cause and Friedrich's cliff, but it lives on something homelier: opposition. He who knows only his own side of the case knows little of that. Free spirits are not born of liberation, gentlemen. They are born of worthy enemies." },
                { speaker: "nietzsche", text: "*laughing fully* And there is the Englishman's genius - he has just declared our feud a public utility! Done, John: I keep Voltaire as my enemy-ancestor, you keep me as your favorite alarm. Freedom as a quarrel that never files for divorce." }
            ],
            climax: "The dedication is contested and the estate divided: freedom FOR, freedom FROM, and freedom AGAINST split the inheritance three ways.",
            resolution: "No chord - a tritone hides in this trio like a dare. The free spirit has no home key: it is a lineage of magnificent quarrels, each generation liberated by the one it argues with."
        },

        'trio_C_D_G': {
            philosophers: ["hobbes", "locke", "mill"],
            title: "The Liberal Tradition",
            arendtAppears: false,
            preamble: "Three Englishmen, three centuries, one unfinished sentence beginning 'Government exists to...'",
            exchanges: [
                { speaker: "hobbes", text: "I shall open the sentence, gentlemen, having paid the research costs: government exists to end the war of every man against every man. Full stop. Everything after my full stop is embroidery, stitched by men who never smelled the battlefield." },
                { speaker: "locke", text: "Yet you embroidered first, Thomas - the safety of the people is already a purpose, and purposes invite audits. I completed your clause: to preserve life, liberty, and estate, by consent, on trust. Break the trust and the sentence begins again. You built the engine; I installed the brakes." },
                { speaker: "mill", text: "And I - apologetically, as is my custom - moved the full stop once more: to secure each person the widest liberty compatible with the liberty of all. Thomas got us out of the churchyard, John into the courtroom. Someone had to get us out of one another's parlors." },
                { speaker: "hobbes", text: "Note the pattern before you preen, Mill: each of you thins the sovereign and banks the peace he purchased. Pray your heirs inherit the peace, and not merely the thinning." }
            ],
            climax: "The sentence gains a clause per century and refuses to end - the full stop migrating like a border after a war.",
            resolution: "A suspended second - the liberal tradition in one chord: never resolved, forever amended. The sentence stays open on purpose. Tyranny is a full stop, placed early, by someone certain he had finished it."
        },

        'trio_C_E_F': {
            philosophers: ["hobbes", "rousseau", "voltaire"],
            title: "The Lisbon Question",
            arendtAppears: false,
            preamble: "Lisbon falls, the Armada looms, the fences rise: three men explain what to do about a world that frightens us.",
            exchanges: [
                { speaker: "hobbes", text: "My mother, hearing the Armada was come, gave birth to twins: myself and fear. I never disowned my brother, gentlemen - I employed him. Fear is the one counselor that never flatters. Build on it, and you build once." },
                { speaker: "voltaire", text: "I met your brother at Lisbon, Thomas - thirty thousand dead between mass and pudding, and the priests explaining the optics of Providence before the dust had settled. I wrote a poem against the explanation. When the universe misbehaves, one may at least decline to call it justice." },
                { speaker: "rousseau", text: "And I answered your poem, Voltaire, and I stand by the letter: nature did not build seven-story houses in Lisbon - we did. We stacked ourselves like cargo for commerce's sake, then blamed the earth for shrugging. Your quarrel is not with Providence. It is with the city - and you will not say so, because you are its favorite tenant." },
                { speaker: "voltaire", text: "*quietly, without wit for once* Tell the child under the rubble he was poorly housed, Jean-Jacques. I will wait." },
                { speaker: "hobbes", text: "*after a silence* And there, gentlemen, is the whole of politics: the earth shrugs, the child is under the rubble, and the living must decide what to build next - counting, this time, the weight of the roof." }
            ],
            climax: "The earthquake outlasts its explanations: terror employed, terror indicted, terror refused - and the rubble indifferent to all three.",
            resolution: "No chord - grief never harmonizes with its explanations. The quake needs no meaning to level a city; what men build next is the only sentence they finish. Fear drafts it. Mercy must edit."
        },

        'trio_C_E_G': {
            philosophers: ["hobbes", "rousseau", "mill"],
            title: "The Home Key",
            arendtAppears: false,
            preamble: "The frightened man, the homesick man, and the hopeful man strike the instrument's home chord - to nobody's greater surprise than theirs.",
            exchanges: [
                { speaker: "hobbes", text: "State your business briefly, gentlemen; concord makes me suspicious. Mine is peace. Not glory, not virtue - peace. I ranked it above liberty because I had seen the invoice for the alternative, itemized in neighbors." },
                { speaker: "rousseau", text: "And mine, Thomas - you will laugh - is also peace. But peace WITH ourselves: an order no man bows under, because every man is its co-author. I never asked to break your sword. I asked whose hand it serves, and answered: all of ours, or none." },
                { speaker: "mill", text: "Then I arrive suspiciously late with the same parcel. Peace, yes; co-authorship, yes - and one amendment in the margin: the order must leave each signatory room to grow strange. A society is judged by the oddity it can afford. Peace that requires sameness is only quiet." },
                { speaker: "hobbes", text: "*a long pause* Co-authored, with room for oddity - and still one common power holding the page flat. Gentlemen, say your versions loudly enough and you will find you have described a single commonwealth. No one is more astonished than I." }
            ],
            climax: "Order, freedom, and nature stop circling: the tonic sounds, and three centuries of quarrel turn out to be voicings of one chord.",
            resolution: "C major - the home key, found by its three least likely tenants. Peace, consent, and room to differ were never rivals; they are the root, third, and fifth of any commonwealth worth the name."
        },

        'trio_C_F_G': {
            philosophers: ["hobbes", "voltaire", "mill"],
            title: "Power and Progress",
            arendtAppears: false,
            preamble: "Does mankind improve? The actuary says buy insurance, the satirist says read the fine print, the reformer says amend the policy.",
            exchanges: [
                { speaker: "hobbes", text: "Progress, gentlemen, is a fair-weather word. Arts, sciences, navigation - all of it rides on one dull precondition: that men are not presently killing each other. I supply the precondition. You may keep the applause." },
                { speaker: "voltaire", text: "And once supplied, Thomas, your precondition takes bows indefinitely! I have watched sovereigns keep the peace the way misers keep wine - never poured. Progress is not order plus patience. It is order plus impertinence: someone must mock the wall so it remembers it is scaffolding." },
                { speaker: "mill", text: "You have divided my sentence between you. Order without criticism hardens - a civilization can perfect its customs and simply stop; I named names in my day. Criticism without order rearranges rubble. Progress is a gait, gentlemen: one foot planted, one foot swinging, and the whole art in letting neither become permanent." },
                { speaker: "hobbes", text: "A gait. Then mind that your swinging foot remembers, Mill: the planted one is standing on soldiers." },
                { speaker: "voltaire", text: "And the planted one, Thomas, might recall that soldiers have historically proven very poor at walking forward." }
            ],
            climax: "Scaffolding or wall, planted foot or swinging - progress is caught mid-stride and asked to prove it is not falling.",
            resolution: "A suspended fourth - the walking chord, always leaning, never landed. Progress has no final cadence: it is the suspension itself, sustained, with order and impertinence forever trading the downbeat."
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
            preamble: "Four voices that shattered comfortable assumptions about human nature and society.",
            movements: [
                {
                    theme: "What Are We?",
                    exchanges: [
                        { speaker: "hobbes", text: "We are wolves in sheep's clothing - civilization merely muzzles us." },
                        { speaker: "rousseau", text: "We were lambs corrupted into wolves! The beast within is civilization's creation." },
                        { speaker: "marx", text: "We are what production makes us! Neither wolves nor lambs but workers alienated from our nature." },
                        { speaker: "nietzsche", text: "We are bridges, not destinations! The beast and the angel - both to be overcome!" }
                    ]
                }
            ],
            arendtEntry: {
                intro: "A voice that has seen humanity at its worst and best speaks.",
                line: "You ask what we ARE - but humans are not things with fixed natures. We are beings who act, who begin, who can always start something new. That capacity for beginning - for natality - is what totalitarianism tried to destroy, and what politics must protect."
            },
            finale: "Wolves, lambs, workers, bridges - or something that can always become otherwise?",
            resolution: "Human nature may be precisely this: the creature that cannot stop asking what it is - and can always answer differently."
        },

        'quartet_C_D_E_F': {
            philosophers: ["hobbes", "locke", "rousseau", "voltaire"],
            title: "The Enlightenment Quartet",
            arendtAppears: false,
            preamble: "Four voices of modernity's birth - who agreed on almost nothing except that the old world was dying.",
            movements: [
                {
                    theme: "On Reason",
                    exchanges: [
                        { speaker: "voltaire", text: "Reason! The light that dispels superstition! Trust it utterly, gentlemen!" },
                        { speaker: "rousseau", text: "Trust reason? Reason built the Bastille. Reason is a tool - it serves whatever master holds it." },
                        { speaker: "hobbes", text: "Reason without enforcement is mere wind. Men can reason their way to any conclusion that serves their appetite." },
                        { speaker: "locke", text: "Then you do not trust reason at all, Thomas - only fear. But I say: reason well-exercised leads to natural law." }
                    ]
                },
                {
                    theme: "On Progress",
                    exchanges: [
                        { speaker: "voltaire", text: "We progress! Each generation knows more, suffers less!" },
                        { speaker: "rousseau", text: "We REGRESS! Each generation knows more ways to be miserable!" },
                        { speaker: "hobbes", text: "Progress, regress - words for the same motion. Human nature does not change." },
                        { speaker: "locke", text: "Then why do you write, Thomas? Even you believe in some kind of improvement." }
                    ]
                }
            ],
            finale: "Four notes, four visions, one impossible chord. The Enlightenment argued with itself, and from that argument modernity was born.",
            resolution: "What unites them is not agreement but ambition: the belief that human beings could, through thought, remake their world."
        },

        'quartet_D_E_F_G': {
            philosophers: ["locke", "rousseau", "voltaire", "mill"],
            title: "Democratic Foundations",
            arendtAppears: true,
            preamble: "Four architects of democratic thought - whose blueprints often contradicted.",
            movements: [
                {
                    theme: "What Makes Democracy?",
                    exchanges: [
                        { speaker: "locke", text: "Consent! Government derives just powers from the consent of the governed." },
                        { speaker: "rousseau", text: "Not mere consent - the general will! True democracy is not counting heads but finding the common good." },
                        { speaker: "voltaire", text: "Neither! Democracy requires enlightened citizens who can judge - and mock - their rulers." },
                        { speaker: "mill", text: "All this, plus protection for the dissenter. Democracy without minority rights is tyranny by majority." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "A voice that has seen democracy succeed and fail adds depth.",
                line: "You speak of consent, will, enlightenment, protection - but democracy lives in action, not structures. It is the capacity to found something new together, to make promises and keep them, to appear before each other as equals who differ."
            },
            finale: "Consent, general will, enlightened judgment, minority protection, political action - democracy requires all of these, in tension.",
            resolution: "Democracy is not a destination but a practice - something done, not merely had."
        },

        'quartet_A_D_F_G': {
            philosophers: ["marx", "locke", "voltaire", "mill"],
            title: "Liberty vs. Equality",
            arendtAppears: true,
            preamble: "The great tension of modern politics: can we have both freedom and equality?",
            movements: [
                {
                    theme: "The Tension",
                    exchanges: [
                        { speaker: "locke", text: "Liberty must come first! Equal in rights, not outcomes. Any attempt to equalize outcomes requires tyranny." },
                        { speaker: "marx", text: "Your 'equal rights' protect unequal power! True equality: from each according to ability, to each according to need." },
                        { speaker: "voltaire", text: "I care nothing for equality of condition - only equality before wit! Let the clever rise, let the fool be mocked." },
                        { speaker: "mill", text: "Must we choose? Progressive taxation, universal education - liberty and equality can grow together." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "A voice that has thought deeply about political foundations speaks.",
                line: "You pose a false choice. Equality is not sameness - it is the recognition that we are all capable of speech and action in the public realm. Liberty is not isolation - it is the freedom to appear before others as who we are. Both require, and enable, each other."
            },
            finale: "Perhaps liberty and equality are not opposites but twins - each incomplete without the other.",
            resolution: "The question is not liberty OR equality, but what kind of liberty and equality make each other possible."
        },

        'quartet_A_B_C_G': {
            philosophers: ["marx", "nietzsche", "hobbes", "mill"],
            title: "Power's Shadows",
            arendtAppears: true,
            preamble: "When the extreme visions of power gather, their shadows merge into something darker.",
            movements: [
                {
                    theme: "Power Unbound",
                    exchanges: [
                        { speaker: "hobbes", text: "Without absolute sovereign power, there is only chaos. Better the Leviathan than the war of all." },
                        { speaker: "marx", text: "But your Leviathan serves only the ruling class! Replace it with the dictatorship of the proletariat - then power withers." },
                        { speaker: "nietzsche", text: "Neither your bourgeois state nor your worker's revolution! The will to power transcends your political toys." },
                        { speaker: "mill", text: "You all terrify me. Absolute power - in any hands - threatens the individual. The only legitimate power is limited power." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "A witness to power's worst abuses speaks.",
                line: "I have seen where unlimited power leads - in the camps, in the purges, in the midnight knock. Power without limit becomes terror. And terror does not rule - it destroys the capacity for rule itself, leaving only violence."
            },
            finale: "Four visions of power - three that claimed necessity, one that warned against them all.",
            resolution: "The shadow of totalitarianism falls across every theory that imagines power can solve all problems."
        },

        'quartet_A_D_E_G': {
            philosophers: ["locke", "rousseau", "mill", "marx"],
            title: "The Equality Dilemma",
            arendtAppears: false,
            preamble: "Four thinkers who championed equality - and meant radically different things.",
            movements: [
                {
                    theme: "Equal in What?",
                    exchanges: [
                        { speaker: "locke", text: "Equal in natural rights - life, liberty, property. Not equal in outcomes!" },
                        { speaker: "rousseau", text: "Equal in our original condition - before property introduced inequality!" },
                        { speaker: "mill", text: "Equal in opportunity, equal before the law, equal in voice." },
                        { speaker: "marx", text: "None of this is equality! True equality: from each according to ability, to each according to need!" }
                    ]
                },
                {
                    theme: "The Price of Equality",
                    exchanges: [
                        { speaker: "locke", text: "Forced equality of outcomes requires tyranny over the productive." },
                        { speaker: "marx", text: "Your 'freedom' is the freedom of the strong to exploit the weak!" },
                        { speaker: "mill", text: "Must we choose? Can't progressive measures preserve liberty while reducing inequality?" },
                        { speaker: "rousseau", text: "You're all rearranging deck chairs. The ship of civilization was sinking when it launched." }
                    ]
                }
            ],
            finale: "The four-note chord refuses resolution. Equality of what? For whom? At what cost?",
            resolution: "Perhaps equality is not a destination but a direction - a star to navigate by, never reached but always orienting."
        },

        'quartet_A_B_C_F': {
            philosophers: ["marx", "nietzsche", "hobbes", "voltaire"],
            title: "Power, Will, and Wit",
            arendtAppears: false,
            preamble: "The absolutist, the revolutionary, the prophet, and the satirist debate the foundations of authority.",
            movements: [
                {
                    theme: "The Nature of Authority",
                    exchanges: [
                        { speaker: "hobbes", text: "Authority must be absolute and undivided. The sovereign's word is law." },
                        { speaker: "voltaire", text: "And when the sovereign is a fool? Better to mock authority than to worship it blindly." },
                        { speaker: "marx", text: "Your sovereign serves capital, Thomas. Your mockery changes nothing, Voltaire." },
                        { speaker: "nietzsche", text: "You all cling to authority - political, economic, or rational. The Overman creates his own values!" }
                    ]
                }
            ],
            finale: "Authority defended, mocked, unmasked, and transcended - four responses to the same human need.",
            resolution: "Perhaps authority is inevitable, and the question is only whether we bow, laugh, resist, or rise above."
        },

        'quartet_A_B_D_E': {
            philosophers: ["marx", "nietzsche", "locke", "rousseau"],
            title: "Human Nature Disputed",
            arendtAppears: false,
            preamble: "Four radically different visions of what human beings fundamentally are.",
            movements: [
                {
                    theme: "What Are We?",
                    exchanges: [
                        { speaker: "locke", text: "Rational beings capable of discovering natural law. Reason defines us." },
                        { speaker: "rousseau", text: "Naturally good beings corrupted by society. Innocence defines us - before we lost it." },
                        { speaker: "marx", text: "Productive beings defined by our labor. Economic relations shape everything." },
                        { speaker: "nietzsche", text: "Beings capable of self-overcoming! We are bridges to something greater." }
                    ]
                }
            ],
            finale: "Rational, innocent, productive, or transcendent - perhaps we are all of these in different moments.",
            resolution: "Human nature may be precisely its plasticity - we become what we believe we are."
        },

        'quartet_A_B_D_F': {
            philosophers: ["marx", "nietzsche", "locke", "voltaire"],
            title: "Against the Old Order",
            arendtAppears: false,
            preamble: "Four revolutionaries of thought - who would rebuild the world on different foundations.",
            movements: [
                {
                    theme: "What Must Be Destroyed?",
                    exchanges: [
                        { speaker: "voltaire", text: "Superstition and religious tyranny! Ecrasez l'infame!" },
                        { speaker: "locke", text: "Arbitrary power and divine right! Government requires consent." },
                        { speaker: "marx", text: "The entire economic system! Capital exploits labor." },
                        { speaker: "nietzsche", text: "All slave morality! Including your 'reason' and 'rights' and 'equality'!" }
                    ]
                }
            ],
            finale: "Each saw different chains. Perhaps they were all right - and all incomplete.",
            resolution: "Revolution succeeds when it destroys what was rotten. It fails when it destroys what was sound."
        },

        'quartet_A_B_D_G': {
            philosophers: ["marx", "nietzsche", "locke", "mill"],
            title: "The Individual Question",
            arendtAppears: false,
            preamble: "Four visions of the individual - protected, transcended, or dissolved in collective.",
            movements: [
                {
                    theme: "What Is the Individual?",
                    exchanges: [
                        { speaker: "locke", text: "A bearer of natural rights that no power may justly violate." },
                        { speaker: "mill", text: "An experiment in living whose liberty benefits all humanity." },
                        { speaker: "nietzsche", text: "A potential for greatness - or a member of the herd, depending on will." },
                        { speaker: "marx", text: "A fiction of bourgeois ideology! We are fundamentally social beings." }
                    ]
                }
            ],
            finale: "Protected, celebrated, challenged, or denied - the individual remains the great question of modern thought.",
            resolution: "Perhaps the individual is real but not fundamental - a creation of society that can reshape society in turn."
        },

        'quartet_A_B_E_F': {
            philosophers: ["marx", "nietzsche", "rousseau", "voltaire"],
            title: "Civilization on Trial",
            arendtAppears: false,
            preamble: "Four critics of civilization - with incompatible verdicts.",
            movements: [
                {
                    theme: "The Case Against",
                    exchanges: [
                        { speaker: "voltaire", text: "Civilization is progress marred by superstition. Purify it with reason!" },
                        { speaker: "rousseau", text: "Civilization is corruption wearing a pretty mask. Return to nature!" },
                        { speaker: "marx", text: "Civilization is class oppression justified by ideology. Transform its base!" },
                        { speaker: "nietzsche", text: "Civilization is the revenge of the weak against the strong. Transcend it!" }
                    ]
                }
            ],
            finale: "Four diagnoses, four prescriptions - purify, return, transform, transcend.",
            resolution: "Perhaps civilization contains all these diseases - and all their cures as well."
        },

        'quartet_A_B_E_G': {
            philosophers: ["marx", "nietzsche", "rousseau", "mill"],
            title: "Happiness and History",
            arendtAppears: false,
            preamble: "Is history progress toward happiness, or something else entirely?",
            movements: [
                {
                    theme: "What Is Progress?",
                    exchanges: [
                        { speaker: "mill", text: "Progress is increasing happiness for increasing numbers. Utility is the measure." },
                        { speaker: "rousseau", text: "Your 'progress' is regress! Natural man was happier than any philosophe." },
                        { speaker: "marx", text: "History progresses through class struggle toward communist society - then true happiness." },
                        { speaker: "nietzsche", text: "Happiness is the goal of the last man! History should produce greatness, not comfort." }
                    ]
                }
            ],
            finale: "Happiness measured, happiness lost, happiness promised, happiness scorned.",
            resolution: "Perhaps different souls need different destinations - and forcing one path is the real tragedy."
        },

        'quartet_A_B_F_G': {
            philosophers: ["marx", "nietzsche", "voltaire", "mill"],
            title: "Freedom's Voices",
            arendtAppears: false,
            preamble: "Four champions of freedom - with irreconcilable definitions.",
            movements: [
                {
                    theme: "What Is Freedom?",
                    exchanges: [
                        { speaker: "voltaire", text: "Freedom to think, speak, and mock! Let reason destroy superstition." },
                        { speaker: "mill", text: "Freedom to live as one chooses, harming no others. Experiments in living!" },
                        { speaker: "marx", text: "Freedom from exploitation! Your abstract liberty means nothing to the starving." },
                        { speaker: "nietzsche", text: "Freedom to create values! Your 'freedom' is just permission to be mediocre." }
                    ]
                }
            ],
            finale: "Freedom of thought, freedom of action, freedom from want, freedom to create.",
            resolution: "Perhaps complete freedom requires all four - and they support rather than contradict each other."
        },

        'quartet_A_C_D_E': {
            philosophers: ["marx", "hobbes", "locke", "rousseau"],
            title: "The Social Contract Wars",
            arendtAppears: true,
            preamble: "Three architects of social contract theory meet their most radical critic.",
            movements: [
                {
                    theme: "Why Government?",
                    exchanges: [
                        { speaker: "hobbes", text: "To escape the war of all against all! Without sovereign power, chaos!" },
                        { speaker: "locke", text: "To protect our natural rights! Government is a trust, revocable if violated." },
                        { speaker: "rousseau", text: "To realize the general will! True freedom through collective self-rule." },
                        { speaker: "marx", text: "Government is class rule masquerading as social contract! The state serves capital." }
                    ]
                }
            ],
            arendtEntry: {
                intro: "A voice that has seen contracts broken speaks.",
                line: "You argue about why government exists. But I have seen governments do the unthinkable. The question is not 'why government?' but 'what spaces must remain beyond its reach?'"
            },
            finale: "Protection, rights, general will, or class rule - the social contract wears many faces.",
            resolution: "Perhaps every social contract contains both liberation and potential tyranny."
        },

        'quartet_A_C_D_F': {
            philosophers: ["marx", "hobbes", "locke", "voltaire"],
            title: "Foundations of Modernity",
            arendtAppears: false,
            preamble: "Four thinkers who shaped the modern world - often by disagreeing with each other.",
            movements: [
                {
                    theme: "What Made Us Modern?",
                    exchanges: [
                        { speaker: "hobbes", text: "The recognition that order must be constructed, not assumed. We made the state." },
                        { speaker: "locke", text: "The discovery of natural rights that limit power. We made constitutionalism." },
                        { speaker: "voltaire", text: "The courage to question everything. We made the Enlightenment." },
                        { speaker: "marx", text: "The rise of capitalism - and its contradictions. We made history conscious of itself." }
                    ]
                }
            ],
            finale: "State-building, rights, critique, and economic analysis - the pillars of modern thought.",
            resolution: "Modernity is not one thing but a conversation - still ongoing, still unresolved."
        },

        'quartet_A_C_E_F': {
            philosophers: ["marx", "hobbes", "rousseau", "voltaire"],
            title: "Order and Its Enemies",
            arendtAppears: false,
            preamble: "The defender of order meets three who challenged it - from different directions.",
            movements: [
                {
                    theme: "Is Order Good?",
                    exchanges: [
                        { speaker: "hobbes", text: "Order is the precondition of everything! Without the sovereign, only chaos." },
                        { speaker: "voltaire", text: "Order that crushes thought is not worth having. Mock tyrants, question everything!" },
                        { speaker: "rousseau", text: "Your 'order' is chains! Natural freedom was lost when we submitted to states." },
                        { speaker: "marx", text: "Your order is class domination! It will be swept away by revolution." }
                    ]
                }
            ],
            finale: "Order defended against wit, nostalgia, and revolution - and perhaps strengthened by the attack.",
            resolution: "Perhaps order survives only by incorporating its critics - or by crushing them."
        },

        'quartet_A_C_E_G': {
            philosophers: ["marx", "hobbes", "rousseau", "mill"],
            title: "Society and the Individual",
            arendtAppears: false,
            preamble: "What is the relationship between the individual and the collective?",
            movements: [
                {
                    theme: "Individual or Society First?",
                    exchanges: [
                        { speaker: "hobbes", text: "Society creates individuals! Outside the commonwealth, we are merely beasts." },
                        { speaker: "rousseau", text: "Individuals create society - and are corrupted by their creation." },
                        { speaker: "mill", text: "Society serves individuals. Its purpose is human flourishing." },
                        { speaker: "marx", text: "Individuals are social beings. There is no 'individual' outside social relations." }
                    ]
                }
            ],
            finale: "Society creates, corrupts, serves, and constitutes individuals - all at once.",
            resolution: "Perhaps individual and society are not opposed but mutually constituting."
        },

        'quartet_A_C_F_G': {
            philosophers: ["marx", "hobbes", "voltaire", "mill"],
            title: "Power and Progress",
            arendtAppears: false,
            preamble: "Does progress require power, or freedom from power?",
            movements: [
                {
                    theme: "How Does Progress Happen?",
                    exchanges: [
                        { speaker: "hobbes", text: "Progress requires order! Only stable sovereignty allows arts and sciences to flourish." },
                        { speaker: "voltaire", text: "Progress requires freedom to criticize! Question everything, mock folly!" },
                        { speaker: "mill", text: "Progress requires experiments in living. Diversity of thought and practice." },
                        { speaker: "marx", text: "Progress requires changing the economic base. Everything else follows." }
                    ]
                }
            ],
            finale: "Order, criticism, experimentation, transformation - four engines of progress.",
            resolution: "Perhaps progress needs all four in different proportions at different times."
        },

        'quartet_A_D_E_F': {
            philosophers: ["marx", "locke", "rousseau", "voltaire"],
            title: "The Enlightenment and Its Heirs",
            arendtAppears: false,
            preamble: "Three Enlightenment figures and the revolutionary who both completed and challenged them.",
            movements: [
                {
                    theme: "What Did the Enlightenment Achieve?",
                    exchanges: [
                        { speaker: "voltaire", text: "We demolished superstition and established reason! A new age began." },
                        { speaker: "locke", text: "We established natural rights and limited government. Freedom from arbitrary power!" },
                        { speaker: "rousseau", text: "We diagnosed civilization's disease - even if we couldn't cure it." },
                        { speaker: "marx", text: "You freed the bourgeoisie. I will free humanity - by completing your unfinished revolution." }
                    ]
                }
            ],
            finale: "The Enlightenment ended tyranny, established rights, diagnosed modernity, and inspired revolution.",
            resolution: "Every enlightenment casts new shadows - and creates new questions it cannot answer."
        },

        'quartet_A_E_F_G': {
            philosophers: ["marx", "rousseau", "voltaire", "mill"],
            title: "Dreams of a Better World",
            arendtAppears: false,
            preamble: "Four visions of how the world could be improved - each confident, each different.",
            movements: [
                {
                    theme: "What Would Make the World Better?",
                    exchanges: [
                        { speaker: "voltaire", text: "Crush superstition! Let reason and tolerance prevail everywhere." },
                        { speaker: "rousseau", text: "Return to simpler ways! Strip away the corruptions of civilization." },
                        { speaker: "mill", text: "Maximize liberty! Let individuals flourish in their own ways." },
                        { speaker: "marx", text: "Transform economic relations! End exploitation and alienation." }
                    ]
                }
            ],
            finale: "Reason, simplicity, liberty, equality - four dreams that may or may not be compatible.",
            resolution: "Perhaps the better world requires elements of all four - carefully balanced."
        },

        'quartet_B_C_D_E': {
            philosophers: ["nietzsche", "hobbes", "locke", "rousseau"],
            title: "Human Nature: Four Portraits",
            arendtAppears: false,
            preamble: "What are human beings really like? Four radically different answers.",
            movements: [
                {
                    theme: "The Human Condition",
                    exchanges: [
                        { speaker: "hobbes", text: "Competitive, fearful, glory-seeking. Without restraint, we destroy each other." },
                        { speaker: "locke", text: "Rational, capable of recognizing natural law. We can live in peace through reason." },
                        { speaker: "rousseau", text: "Naturally good, corrupted by society. The savage was content; we are miserable." },
                        { speaker: "nietzsche", text: "You all describe the herd! Some humans can overcome - can create new values." }
                    ]
                }
            ],
            finale: "Fearful beasts, rational agents, corrupted innocents, potential Overmen - perhaps all at once.",
            resolution: "Human nature may be precisely its openness - we become what we believe ourselves to be."
        },

        'quartet_B_C_D_F': {
            philosophers: ["nietzsche", "hobbes", "locke", "voltaire"],
            title: "Reason on Trial",
            arendtAppears: false,
            preamble: "Three defenders of reason meet their greatest critic.",
            movements: [
                {
                    theme: "Can Reason Guide Us?",
                    exchanges: [
                        { speaker: "locke", text: "Reason reveals natural law. It is the candle God set up in us." },
                        { speaker: "voltaire", text: "Reason demolishes superstition! It is our greatest weapon." },
                        { speaker: "hobbes", text: "Reason requires enforcement. Without power, it's mere wind." },
                        { speaker: "nietzsche", text: "Your Reason is another idol! I philosophize with a hammer - and your temples crumble." }
                    ]
                }
            ],
            finale: "Reason divine, reason militant, reason requiring force, reason demolished.",
            resolution: "Perhaps reason is a tool, not a master - useful but not ultimate."
        },

        'quartet_B_C_D_G': {
            philosophers: ["nietzsche", "hobbes", "locke", "mill"],
            title: "The Individual and Power",
            arendtAppears: false,
            preamble: "How should power and individuals relate? Four very different answers.",
            movements: [
                {
                    theme: "Individual vs. Power",
                    exchanges: [
                        { speaker: "hobbes", text: "Individuals surrender power to the sovereign for protection. That is the deal." },
                        { speaker: "locke", text: "Individuals retain natural rights. Power exists only to protect them." },
                        { speaker: "mill", text: "Power must leave individuals free to live as they choose, harming none." },
                        { speaker: "nietzsche", text: "Power is for those strong enough to seize it! Rights are consolation prizes for the weak." }
                    ]
                }
            ],
            finale: "Surrendered, retained, protected, seized - four relationships between individual and power.",
            resolution: "Perhaps the question is not whether to limit power, but for whom and how."
        },

        'quartet_B_C_E_F': {
            philosophers: ["nietzsche", "hobbes", "rousseau", "voltaire"],
            title: "Civilization: Pro and Con",
            arendtAppears: false,
            preamble: "Four judgments on civilization - none entirely favorable.",
            movements: [
                {
                    theme: "Is Civilization Worth It?",
                    exchanges: [
                        { speaker: "hobbes", text: "Civilization saves us from chaos! Without it, life is nasty, brutish, short." },
                        { speaker: "voltaire", text: "Civilization has promise, marred by superstition. Purify it with reason!" },
                        { speaker: "rousseau", text: "Civilization corrupts! We traded natural freedom for gilded chains." },
                        { speaker: "nietzsche", text: "Civilization domesticates! It breeds tame animals where there should be wild creators." }
                    ]
                }
            ],
            finale: "Civilization: necessity, project, corruption, or cage? Perhaps all at once.",
            resolution: "We cannot go back to nature - but we need not accept civilization as it is."
        },

        'quartet_B_C_E_G': {
            philosophers: ["nietzsche", "hobbes", "rousseau", "mill"],
            title: "Order, Nature, Freedom, Happiness",
            arendtAppears: false,
            preamble: "Four ultimate values in conflict - or perhaps in conversation.",
            movements: [
                {
                    theme: "What Matters Most?",
                    exchanges: [
                        { speaker: "hobbes", text: "Order! Without it, no rights, no freedom, no happiness - only chaos." },
                        { speaker: "rousseau", text: "Nature! We were happy before civilization poisoned us with comparison and vanity." },
                        { speaker: "mill", text: "Freedom! The right to pursue happiness in our own way, harming no others." },
                        { speaker: "nietzsche", text: "Greatness! What do I care for your happiness? I want excellence, tragedy, heights!" }
                    ]
                }
            ],
            finale: "Order, nature, freedom, greatness - perhaps we need all, in different proportions.",
            resolution: "The good life may require elements each philosopher feared to include."
        },

        'quartet_B_C_F_G': {
            philosophers: ["nietzsche", "hobbes", "voltaire", "mill"],
            title: "Authority and Its Critics",
            arendtAppears: false,
            preamble: "The defender of absolute authority meets three very different critics.",
            movements: [
                {
                    theme: "Is Authority Necessary?",
                    exchanges: [
                        { speaker: "hobbes", text: "Absolute authority is the only alternative to absolute chaos!" },
                        { speaker: "voltaire", text: "Authority that cannot withstand mockery deserves none. Let us laugh!" },
                        { speaker: "mill", text: "Limited authority only - enough to prevent harm, no more." },
                        { speaker: "nietzsche", text: "The strong need no authority over them. Only the herd requires shepherds." }
                    ]
                }
            ],
            finale: "Authority defended, mocked, limited, and transcended - the eternal debate.",
            resolution: "Perhaps different people need different relationships to authority."
        },

        'quartet_B_D_E_F': {
            philosophers: ["nietzsche", "locke", "rousseau", "voltaire"],
            title: "The Self and Its Masks",
            arendtAppears: false,
            preamble: "Four views on authenticity - whether the 'true self' exists and how to find it.",
            movements: [
                {
                    theme: "Who Are We Really?",
                    exchanges: [
                        { speaker: "locke", text: "We are continuous consciousness - memory and reason define the self." },
                        { speaker: "rousseau", text: "The true self lies beneath social masks. Strip away artifice and find nature." },
                        { speaker: "voltaire", text: "The self is what it does and says. Judge by actions, not hidden essences." },
                        { speaker: "nietzsche", text: "There is no 'true self' to find - only one to CREATE. Become who you are!" }
                    ]
                }
            ],
            finale: "Remembered, uncovered, performed, created - the self wears many masks, including 'authenticity.'",
            resolution: "Perhaps the question 'who am I really?' is less important than 'who will I become?'"
        },

        'quartet_B_D_E_G': {
            philosophers: ["nietzsche", "locke", "rousseau", "mill"],
            title: "Freedom: Four Dimensions",
            arendtAppears: false,
            preamble: "Four visions of what it means to be free.",
            movements: [
                {
                    theme: "What Is Freedom?",
                    exchanges: [
                        { speaker: "locke", text: "Freedom is security in natural rights - life, liberty, property protected by law." },
                        { speaker: "rousseau", text: "Freedom is obedience to laws we give ourselves - the general will liberates." },
                        { speaker: "mill", text: "Freedom is space to live as we choose, experiment, and grow - the harm principle." },
                        { speaker: "nietzsche", text: "Freedom is self-mastery and value-creation. External liberty means nothing without inner power." }
                    ]
                }
            ],
            finale: "Security, self-legislation, non-interference, self-creation - four freedoms, four projects.",
            resolution: "Perhaps complete freedom requires all four dimensions working together."
        },

        'quartet_B_D_F_G': {
            philosophers: ["nietzsche", "locke", "voltaire", "mill"],
            title: "The Liberal Tradition and Its Critic",
            arendtAppears: false,
            preamble: "Three architects of liberalism meet their great antagonist.",
            movements: [
                {
                    theme: "Is Liberalism Enough?",
                    exchanges: [
                        { speaker: "locke", text: "Natural rights, limited government, consent - the foundation of free society." },
                        { speaker: "voltaire", text: "Free thought, tolerance, critique of authority - the engine of progress." },
                        { speaker: "mill", text: "Individual liberty, the harm principle, experiments in living - human flourishing." },
                        { speaker: "nietzsche", text: "Your liberalism produces the last man - comfortable, mediocre, incapable of greatness!" }
                    ]
                }
            ],
            finale: "Liberalism defended on three fronts, attacked on one - but perhaps strengthened by the challenge.",
            resolution: "Perhaps liberalism needs its critics to avoid the comfortable mediocrity Nietzsche fears."
        },

        'quartet_B_E_F_G': {
            philosophers: ["nietzsche", "rousseau", "voltaire", "mill"],
            title: "Culture and Critique",
            arendtAppears: false,
            preamble: "Four cultural critics - each dissatisfied with their world in different ways.",
            movements: [
                {
                    theme: "What's Wrong With Us?",
                    exchanges: [
                        { speaker: "voltaire", text: "Superstition and intolerance! We cling to absurd beliefs and persecute those who question." },
                        { speaker: "rousseau", text: "Inauthenticity and inequality! We perform for each other instead of living truly." },
                        { speaker: "mill", text: "Conformity and tyranny of majority! We crush eccentricity and punish difference." },
                        { speaker: "nietzsche", text: "Weakness and ressentiment! We call our failures virtues and drag down the exceptional." }
                    ]
                }
            ],
            finale: "Superstitious, inauthentic, conformist, resentful - four diagnoses of cultural disease.",
            resolution: "Perhaps all four diseases are symptoms of the same underlying condition."
        },

        'quartet_C_D_E_G': {
            philosophers: ["hobbes", "locke", "rousseau", "mill"],
            title: "The Social Contract Evolved",
            arendtAppears: false,
            preamble: "The social contract tradition from its origins through its refinement.",
            movements: [
                {
                    theme: "Why Do We Live Together?",
                    exchanges: [
                        { speaker: "hobbes", text: "Fear drives us together. Without the sovereign, life is war." },
                        { speaker: "locke", text: "Reason brings us together. We recognize mutual advantage in cooperation." },
                        { speaker: "rousseau", text: "Corruption brought us together - and chains us still." },
                        { speaker: "mill", text: "We live together to flourish - society enables what isolation prevents." }
                    ]
                }
            ],
            finale: "Fear, reason, corruption, flourishing - four stories about the same arrangement.",
            resolution: "Perhaps society is all of these - our protection, our opportunity, our prison, and our garden."
        },

        'quartet_C_D_F_G': {
            philosophers: ["hobbes", "locke", "voltaire", "mill"],
            title: "The Making of the Modern State",
            arendtAppears: false,
            preamble: "Four thinkers who shaped how we think about government.",
            movements: [
                {
                    theme: "What Should Government Do?",
                    exchanges: [
                        { speaker: "hobbes", text: "Maintain order! Everything else depends on security from violence." },
                        { speaker: "locke", text: "Protect rights! Life, liberty, property - nothing more, nothing less." },
                        { speaker: "voltaire", text: "Enable progress! Support reason, crush superstition, tolerate difference." },
                        { speaker: "mill", text: "Maximize liberty! Prevent harm, then leave individuals alone to flourish." }
                    ]
                }
            ],
            finale: "Order, rights, progress, liberty - the modern state promises all four.",
            resolution: "The question is whether any state can deliver all four - and what happens when they conflict."
        },

        'quartet_C_E_F_G': {
            philosophers: ["hobbes", "rousseau", "voltaire", "mill"],
            title: "Security, Nature, Reason, Freedom",
            arendtAppears: false,
            preamble: "Four fundamental values - each defended as primary, each challenged by the others.",
            movements: [
                {
                    theme: "What Comes First?",
                    exchanges: [
                        { speaker: "hobbes", text: "Security first! Without it, no nature, reason, or freedom survives." },
                        { speaker: "rousseau", text: "Nature first! Your 'security' is a cage; reason and freedom corrupt us." },
                        { speaker: "voltaire", text: "Reason first! It demolishes superstition and shows the way to all else." },
                        { speaker: "mill", text: "Freedom first! Security, nature, and reason serve human flourishing, not vice versa." }
                    ]
                }
            ],
            finale: "Security, nature, reason, freedom - each claims priority, each depends on the others.",
            resolution: "Perhaps the question is not 'which first?' but 'how together?'"
        }
    }
};
