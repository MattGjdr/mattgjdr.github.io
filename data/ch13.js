window.CHAPTER = {
 "id": "ch13",
 "kind": "Campaign",
 "number": "13",
 "title": "The Ugly Truth",
 "pages": "56–59",
 "header": "img/ch13-header.jpg",
 "setup": "img/ch13-setup.jpg",
 "setupNote": "Table space 84 × 56 cm, two Dungeon Trays (2): Maps B7-F and C6-F on the left tray, C4-F and B3-F on the right tray, with E7-F between them. Door 01 is on the bottom edge of Map C4-F. Monsters marked 2+, 3+, 4+, 5+ are placed only with that many players or more. The legend calls the Shadow Knight a “Manifestation Apparition”; the rules call it the Manifestation of Wrath.",
 "cast": {
  "narrator": {
   "name": "Narrator",
   "engine": "kokoro",
   "voice": "bm_george",
   "speed": 0.95
  },
  "rules": {
   "name": "Rules",
   "engine": "kokoro",
   "voice": "af_heart",
   "speed": 1.0
  },
  "dearest": {
   "name": "Your Dearest One",
   "engine": "kokoro",
   "voice": "af_nicole",
   "speed": 0.95
  },
  "gilgaroth": {
   "name": "Gil’Garoth, the Lone Shadow",
   "engine": "kokoro",
   "voice": "am_echo",
   "speed": 0.9,
   "pitch": 0.85,
   "fx": "ghost"
  },
  "zulan": {
   "name": "Zulan’Thallas, the Azure Wind of Change",
   "engine": "kokoro",
   "voice": "am_michael",
   "speed": 0.9,
   "pitch": 0.88,
   "fx": "ghost"
  }
 },
 "checklist": [
  "Coming straight from Chapter 12 (a Sequential Chapter, no Camp Phase): keep your Hero Boards and the Initiative Track as they are, with the Rune card turned to face A, then undo all Setups from the board. If you ended the game session in between, redistribute the Curse Cubes and Trauma Cubes noted in the Campaign Log, and draw the noted number of Runes from the bag onto the Initiative Track without placing any Darkness tiles.",
  "Build the map as shown: two Dungeon Trays (2) with Maps B7-F, C6-F, E7-F, C4-F and B3-F, and Door 01 on the bottom edge of C4-F.",
  "Take the Murderous Apparition, Drifter Apparition and Manifestation of Wrath cards from the Adventure deck. They use the Shadow Vampire, Executioner and Shadow Knight miniatures.",
  "Place the Monsters: 1 Drifter Apparition (Executioner) on C6-F, 1 Manifestation of Wrath (Shadow Knight) on B3-F, 2+: Murderous Apparition (Shadow Vampire) on C4-F, 3+: Drifter Apparition on E7-F (top), 4+: Murderous Apparition on E7-F (bottom left), 5+: Drifter Apparition on C4-F (bottom right).",
  "Misty Node: build the Pile of Runes on E7-F (top left) by taking one Rune of each color from the Initiative Track.",
  "Place 2 Chest tokens (one on C6-F, one on C4-F).",
  "Place the Heroes on the starting spaces (*) on Map B7-F.",
  "Place the Darkness Hunting Rune card, face A up, at the end of the Initiative Track.",
  "Check the Campaign Log for “Sowing Winds” and “Adamant” (Dragon’s Trial) and tick them in the tracker on the Play tab."
 ],
 "rules": [
  {
   "title": "Arriving from Chapter 12 – Sequential Chapter",
   "html": "You only play this Chapter if, at the end of Chapter 12, the group chose to <b>pursue the truth about the Ascension</b> (otherwise you skipped it and went straight to Interlude 03). Chapter 12 counts as a <b>Sequential Chapter</b>, so there is no Camp Phase in between: take a <b>Free Recall Action</b> and recover all Health, remove all Conditions but keep Resource Tokens; pets are dismissed, Companions are kept. Keep the Hero Boards and the Initiative Track as they are (Rune card face A up), undo all Setups, and start turns normally from the first card on the Initiative Track. If you ended the session in between, redistribute the noted Curse and Trauma Cubes (any skills) and draw the noted number of Runes onto the Track (colors can be random) without placing Darkness tiles. There is no Gathering Darkness preparation in this Chapter."
  },
  {
   "title": "Darkness spawning – Darkness Hunting",
   "html": "Darkness emerges from Darkness Spawning points or from Darkness already on the board. Place the <b>Darkness Hunting</b> Rune card, face A up, at the end of the Initiative Track. When the Initiative Marker reaches it: draw the indicated number of Runes (one at a time), place their Darkness tiles, put the Rune(s) on the Initiative Track, then flip the card."
  },
  {
   "title": "Darkness behavior – Standard Mists",
   "html": "Darkness chases the <b>Strongest Hero</b> who is not already on top of Darkness. If all Heroes are on Darkness, skip that spawning and <b>all Heroes suffer STUN</b>. This applies each time a Rune should be drawn but no tile is placed and is called <b>“the Crush.”</b>"
  },
  {
   "title": "Recall Action curse penalty – Double",
   "html": "Whenever a Hero takes a Recall Action (willingly or unwillingly), they receive <b>2 Curse Cubes</b>."
  },
  {
   "title": "Winning & losing",
   "tone": "danger",
   "html": "<b>Fail</b> immediately if a Hero receives more Curse Cubes or Trauma Cubes than they can hold, or if the <b>last Rune</b> in the bag is drawn.<br><b>Win</b> when a player reads an entry that says “The adventure ends here.” (“End of the Adventure – The Azure Wind of Change”)."
  },
  {
   "title": "Special mechanic – Engulfing Mists",
   "html": "There is no Darkness in the Spiritual Realm, but the Mists are dangerous. <b>Darkness tiles deal no damage</b> in this Adventure; all their other effects still apply (HIT penalty, Monster damage boost, interactions with Class abilities…). Crush damage becomes <b>STUN</b>. If a Map tile becomes <b>completely covered</b> by Darkness tiles (or just its revealed part, if it is under a Tray), remove it from the board with every character and object on it. A character removed this way is <b>defeated</b>."
  },
  {
   "title": "Special mechanic – Misty Nodes",
   "html": "Your time in the Spiritual Realm is running out. Every time a <b>Pile of Runes</b> is shown in a Setup, create it by taking <b>one Rune of each color from the Initiative Track</b>. Untying these knots extends your stay."
  },
  {
   "title": "Special mechanic – Tie Breaker",
   "html": "To untie a Misty Node, a Hero <b>adjacent to a Pile of Runes</b> Expends <b>1 AC</b>. Take <b>6 minus the number of Heroes</b> Runes of their choice from that pile and return them to the bag. That Hero also gains <b>FOCUS 1</b> or <b>CLEANSE 1</b>. This is a <b>Cube Action</b> and cannot be taken if a Monster is adjacent to that Rune pile."
  },
  {
   "title": "Special rule – Apparitions",
   "html": "Special Monsters replace the regular ones. Take the <b>Murderous Apparition</b>, <b>Drifter Apparition</b> and <b>Manifestation of Wrath</b> cards from the Adventure deck. They use the <b>Shadow Vampire</b>, <b>Executioner</b> and <b>Shadow Knight</b> miniatures, respectively."
  },
  {
   "title": "Special rule – Water Mirrors",
   "html": "Water tiles are shallow and easily walkable: <b>do not apply SLOW</b> when a character steps on them."
  },
  {
   "title": "Special rule – Dragon’s Trial [Gil’Garoth]",
   "html": "Whenever an <b>orange Rune is drawn</b> (not counting those taken for Stirring Darkness): if any Hero has the <b>“Sowing Winds”</b> Outcome, the Party Leader receives a <b>Curse Cube</b>. If any Hero has the <b>“Adamant”</b> Outcome, the Party Leader receives <b>CLEANSE 1</b> instead. If no Hero has either, ignore this rule. (At the end of Chapter 12 a Hero may have chosen to erase these Outcomes.)"
  },
  {
   "title": "FAQ: What ends the adventure?",
   "tone": "faq",
   "html": "The Adventure Book does not print what triggers “End of the Adventure – The Azure Wind of Change”. Its text (“the dreadful apparition dissolves… as it suffers what would be the final blow”) points to defeating the <b>Manifestation of Wrath</b> (Shadow Knight, on B3-F); its Adventure card most likely says so. Check the card."
  },
  {
   "title": "FAQ: Pile of Runes and the Dragon’s Trial",
   "tone": "faq",
   "html": "The Misty Node Runes are <i>taken</i> from the Initiative Track, not <i>drawn</i> from the bag, so they presumably do not trigger the Dragon’s Trial (that is what “do not count those taken for Stirring Darkness” seems to mean). Runes untied with Tie Breaker go back into the bag, which also buys you time before the last Rune is drawn."
  },
  {
   "title": "FAQ: Camp Phase?",
   "tone": "faq",
   "html": "The ending says “proceed to the Camp Phase and read ‘After the Adventure – The Ugly Truth’”, while Chapter 12 said the Camp Phase happens only after Interlude 03. Read “After the Adventure”, then Interlude 03 and its Realmshift instructions; it is safest to hold the Camp Phase after the Interlude."
  }
 ],
 "scenes": [
  {
   "id": "intro",
   "tab": "story",
   "title": "The Ugly Truth",
   "kicker": "Read aloud before setup – you chose to seek the truth about the Ascension in Chapter 12",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Intrigued by what you discovered, you postpone your departure once more for one last adventure.",
      "audio": "audio/ch13/intro_00_00_narrator_2e487dd845.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Moving forward, you find yourself on the steps of a masterful hall, where a throne stands flanked by statuary of the dragon people: A decor that is very reminiscent of the Sanctum of the Ancients.",
      "audio": "audio/ch13/intro_01_00_narrator_632f841635.mp3"
     }
    ],
    [
     {
      "who": "dearest",
      "text": "The abodes of the Ancient Sovereigns are paved over by the culture of the Draconians, for they were the ones charged with preserving the Doctrine of the Six,",
      "audio": "audio/ch13/intro_02_00_dearest_16aefad44c.mp3"
     },
     {
      "who": "narrator",
      "text": "your companion explains, satisfying your curiosity.",
      "audio": "audio/ch13/intro_02_01_narrator_2cccf0376a.mp3"
     },
     {
      "who": "dearest",
      "text": "Which, incidentally, is precisely where we’re going: to meet them.",
      "audio": "audio/ch13/intro_02_02_dearest_f97f3595cf.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Since the first time you heard about the War of the Shadows, through Tharmagar’s lectures and the encounters you have had throughout your adventures, ‘The Six’ is an often-evoked title—A forgotten pantheon that you were never interested in knowing about, because your fight has always been in the present, not the past. However, something inside you always had the feeling that they are somehow connected to the origin of everything.",
      "audio": "audio/ch13/intro_03_00_narrator_96520b2d16.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "On the one hand, you are right. On the other hand, you couldn’t be more wrong...",
      "audio": "audio/ch13/intro_04_00_narrator_9d0a9100f5.mp3"
     }
    ],
    [
     {
      "who": "gilgaroth",
      "text": "But look what we have here...",
      "audio": "audio/ch13/intro_05_00_gilgaroth_6aea36d038.mp3"
     },
     {
      "who": "narrator",
      "text": "a voice reverberates through the mists, hissing, as inaudible as a whisper, but ominous enough to scratch the back of your ears, inside your head.",
      "audio": "audio/ch13/intro_05_01_narrator_4d3a72986d.mp3"
     },
     {
      "who": "gilgaroth",
      "text": "...Nothing less than someone decorated for their bravery, a paragon of their people, a Hero! Or just the shadow of one? That remains to be seen...",
      "audio": "audio/ch13/intro_05_02_gilgaroth_4ac1e17abd.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "You swear you can see a dark silhouette slipping through the misty, pale curtains, watching you. But before you manage to figure out if it is a friend or a foe, a bunch of apparitions come from nowhere, stronger than ever, for their hatred only grows the longer you stay.",
      "audio": "audio/ch13/intro_06_00_narrator_d512df55e6.mp3"
     }
    ],
    [
     {
      "who": "dearest",
      "text": "Gil’Garoth, the Lone Shadow, was not known for his sympathy, but he was no less virtuous than the others,",
      "audio": "audio/ch13/intro_07_00_dearest_77e9aad0b4.mp3"
     },
     {
      "who": "narrator",
      "text": "- your guide says.",
      "audio": "audio/ch13/intro_07_01_narrator_9d0ccfb497.mp3"
     },
     {
      "who": "dearest",
      "text": "Stay firm, my dear: the path will be full of trials, but they are of no use except to teach us the value of victory. Get ready! We have just began...",
      "audio": "audio/ch13/intro_07_02_dearest_c8330e1195.mp3"
     }
    ]
   ]
  },
  {
   "id": "start",
   "tab": "play",
   "title": "Start the Adventure",
   "kicker": "Right after Setup",
   "paragraphs": [
    [
     {
      "who": "rules",
      "text": "After you have completed the following Setup, read these instructions and any other special instructions on the next page. Then you may begin to play the Adventure.",
      "audio": "audio/ch13/start_00_00_rules_ec8189a8f9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The adventure fails immediately when one of the following occurs: A Hero is defeated by receiving more Curse Cubes (CC) or Trauma Cubes (TC) than they can hold; or the last Rune in the bag is drawn. The adventure ends successfully when a player reads an entry that says: “The adventure ends here.”",
      "audio": "audio/ch13/start_01_00_rules_d67803ba1f.mp3"
     }
    ]
   ],
   "choices": [
    "end-azure"
   ],
   "choiceNote": "When the final apparition (most likely the Manifestation of Wrath) is defeated – the book does not print the trigger."
  },
  {
   "id": "end-azure",
   "tab": "ending",
   "title": "End of the Adventure – The Azure Wind of Change",
   "kicker": "Read when the dreadful apparition suffers the final blow",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "As suddenly as it appeared, the dreadful apparition dissolves into a column of black smoke as it suffers what would be the final blow. This is the cue that your host was waiting for to come down to meet you. And it is not alone: The other three entities you met on this journey emerge from the mists, gazing down at you.",
      "audio": "audio/ch13/end-azure_00_00_narrator_3e67e30318.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "The myth-like figures are impressive. They are as long as a sailing ship from snout to tail, with a wingspan that looks twice that. They all have thick, chipped scales, their coloration faded as if the age of their species had caught up with them, something confirmed by the long, thick bristles that protrude from their muzzles and behind their horns like a mane.",
      "audio": "audio/ch13/end-azure_01_00_narrator_370ce216b6.mp3"
     }
    ],
    [
     {
      "who": "zulan",
      "text": "I am Zulan’Thallas, the Azure Wind of Change. My brothers and I are the High Dragons of Drunagor, parents of all the children of your land.",
      "audio": "audio/ch13/end-azure_02_00_zulan_6c6ff490f4.mp3"
     },
     {
      "who": "narrator",
      "text": "The last of them introduces itself, sending a shiver down your spine as you realize the majesty of the four, not six, gathered before you.",
      "audio": "audio/ch13/end-azure_02_01_narrator_6fa02e0b8c.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The adventure ends here. You may now proceed to the Camp Phase and read “After the Adventure – The Ugly Truth” on page 59.",
      "audio": "audio/ch13/end-azure_03_00_rules_471cdf7cf8.mp3"
     }
    ]
   ],
   "choices": [
    "truth"
   ],
   "choiceNote": "Next"
  },
  {
   "id": "truth",
   "tab": "ending",
   "title": "After the Adventure – The Ugly Truth",
   "kicker": "Read after the adventure, before Interlude 03",
   "paragraphs": [
    [
     {
      "who": "zulan",
      "text": "Do you want to know what Ascension really is, mortal?",
      "audio": "audio/ch13/truth_00_00_zulan_1349ec2b20.mp3"
     },
     {
      "who": "narrator",
      "text": "Zulan’Thallas queries, acting as spokesperson for his people.",
      "audio": "audio/ch13/truth_00_01_narrator_7cd847a8ce.mp3"
     }
    ],
    [
     {
      "who": "zulan",
      "text": "Well, here’s the truth: High Magic, the true power to shape worlds and fates, fuels the quintessence of all living things; the energy we call Anima, and you, souls.",
      "audio": "audio/ch13/truth_01_00_zulan_95c9ae79b6.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "And that’s when he told you the most unbelievable story you’ve ever heard:",
      "audio": "audio/ch13/truth_02_00_narrator_0dc3f6dada.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "The Varatash want to devour all life in the cosmos, motivated by sordid purposes that the High Dragons themselves claim they could never understand. They were always at an advantage against the natives of the worlds they raided, as they didn’t mind paying the abominable price of burning Anima from those who stood in their way, sweeping their smaller traces completely from existence.",
      "audio": "audio/ch13/truth_03_00_narrator_0b38ce10f8.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Realizing that this was also the fate that awaited Drunagor, Narang’Erel, the only matriarch among the Ancient Sovereigns, also resorted to this aggressive but powerful way of practicing magic in order to thwart the enemy’s advance. However, having taken pity on her children, the Dragon Princess, as they called her, determined that unlike the Varatash, no one would be forced to sacrifice themselves. The resistance of the Drunagorians would be based on virtue, not tyranny.",
      "audio": "audio/ch13/truth_04_00_narrator_abd02ebbc2.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "And that’s how the High Dragons managed to cast the ‘Cosmic Seal’, the most powerful enchantment ever bestowed on any land, isolating our world from all others. No transplanar portal could bring or take Anima from Drunagor, thus cutting off at once the fuel that strengthened the Varatash, the black miasma that you call ‘Darkness’.",
      "audio": "audio/ch13/truth_05_00_narrator_fff2ee496d.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "However, she was the one who paid the highest price for it, having offered her own Anima in sacrifice. Narang’Erel believed that this was the only way to convey the crucial message that the battle could only be won through the collective effort of all Darenians, no matter what people or caste they belonged to. The legacy of this gesture, the set of teachings she left as a testament to her sacrifice, became the mortar that brings together all the customs of all our peoples for one sole purpose: defeating the Varatash.",
      "audio": "audio/ch13/truth_06_00_narrator_85c947859c.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "The Doctrine was born.",
      "audio": "audio/ch13/truth_07_00_narrator_a3e0c841ff.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "However, lest all her effort be in vain, this burden could not be hers alone. Since the energy that sustains the Seal would wither away as time passed, it would be up to subsequent generations, the survivors of the Shadow Wars, to contribute to the maintenance of it. As you suspected, this would require new, and many, Animas to join Narang’Erel’s, in a constant cycle of sacrifice. The spell responsible for fulfilling this role was given the name Ritual of Ascension, and a moral and philosophical connotation was added to it.",
      "audio": "audio/ch13/truth_08_00_narrator_894d3d64b0.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Which teachings of this first Doctrine remain unchanged through the narratives coined by the High Priests, you are not able to say. Certainly, this is a subject that would interest Tharmagar much more than it would you, even though you are wary of what he might at first think. Nonetheless, the truth had been told. The ritual was not the preparation which would lead supplicants to an ordeal that would judge them deserving or not of eternal life, but a replica of the martyrdom of Narang’Erel in the conjuration of the Cosmic Seal: The ultimate sacrifice.",
      "audio": "audio/ch13/truth_09_00_narrator_a662a2396b.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "How or why it came to change over the ages, you don’t know. Nor do the High Dragons themselves, reduced to existence on the borders of this place. The purpose of hiding the truth was noble, you can’t deny it. But on the other hand, wasn’t building such a sordid lie around such an altruistic act a crime in its own right? Intrigued, confused, and even enraged, you put these thoughts out of your mind and denounce to the Ancient Sovereigns the perverse lie the Ritual of Ascension has become.",
      "audio": "audio/ch13/truth_10_00_narrator_e1a68b5989.mp3"
     }
    ],
    [
     {
      "who": "zulan",
      "text": "A ‘lie’, you say?",
      "audio": "audio/ch13/truth_11_00_zulan_50be5cefcd.mp3"
     },
     {
      "who": "narrator",
      "text": "Zulan’Thallas interrupts you when your anger seems to be endless.",
      "audio": "audio/ch13/truth_11_01_narrator_10a8b1f6b5.mp3"
     },
     {
      "who": "zulan",
      "text": "Oh, but that doesn’t look like a lie to me. What we still don’t understand can never be called a ‘lie’, by the very definition of the term. Maybe a ‘theory’, at best,",
      "audio": "audio/ch13/truth_11_02_zulan_70a87f9664.mp3"
     },
     {
      "who": "narrator",
      "text": "he concludes, inviting you to rethink what you said.",
      "audio": "audio/ch13/truth_11_03_narrator_523f726a70.mp3"
     }
    ],
    [
     {
      "who": "zulan",
      "text": "Before our bodies’ death, even with all our wisdom, we questioned the existence of this place we are now in. Many of us speculated about the existence of an abode for disembodied Animas, but what was propagating in the courts of our people was the premise that there was no force beyond matter, beyond that which could be perceived through the senses,",
      "audio": "audio/ch13/truth_12_00_zulan_a5f6815e14.mp3"
     },
     {
      "who": "narrator",
      "text": "the High Dragon looks around, inviting you to glimpse the irony present in his hissing words.",
      "audio": "audio/ch13/truth_12_01_narrator_84bea1defc.mp3"
     }
    ],
    [
     {
      "who": "zulan",
      "text": "As you can see, even though we were resourceful enough to travel between worlds, we were, in the end, ignorant. Narang’Erel may actually be in yet another Realm, patiently waiting for us all, just like the Spiritual Realm waited for us, and we never believed it. Until we saw ourselves as we are now, sliding through this endless canvas...",
      "audio": "audio/ch13/truth_13_00_zulan_8a9344cc2e.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "You are forced to admit that it makes sense to you.",
      "audio": "audio/ch13/truth_14_00_narrator_1984a1cc13.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "With this last thought, unable to ask anything more or even having the right to a decent farewell, your time in this place is definitely up, and the mists finally swallow you in the embrace you have been putting off for so long. You certainly have a lot to learn, think, and even feel after this encounter. However, this is something for later. The last thing the already-weakened Coalition needs now is a dissenting voice to question the foundations of the Doctrine. Especially dealing with such delicate topics at such a decisive time. Armed with other revelations more pertinent to the battle you all are now waging, you have only one concern in mind...",
      "audio": "audio/ch13/truth_15_00_narrator_19700a9297.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Yithzak.",
      "audio": "audio/ch13/truth_16_00_narrator_3c04a05e97.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You may now proceed to “Interlude 03 – The Hand of Fate” on page 60. At the end you will find some instructions for the Realmshift. Do not forget to read and apply them.",
      "audio": "audio/ch13/truth_17_00_rules_4347e7b02f.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Rewards: The Party Leader takes the Sigil of Narang'Erel card from the Adventure deck.",
      "audio": "audio/ch13/truth_18_00_rules_e44cc6e88d.mp3"
     }
    ]
   ]
  }
 ],
 "interactions": [],
 "trackers": [
  {
   "type": "flip",
   "id": "hunt",
   "label": "Darkness Hunting card",
   "faces": [
    "A",
    "B"
   ],
   "note": "Flip the card after each time it triggers."
  },
  {
   "type": "counter",
   "id": "node",
   "label": "Runes in the Pile of Runes (Misty Node on E7-F)",
   "min": 0,
   "max": 5,
   "start": 5,
   "note": "Tie Breaker: adjacent Hero Expends 1 AC (no Monster adjacent), returns 6 − number of Heroes Runes to the bag and gains FOCUS 1 or CLEANSE 1.",
   "alerts": {
    "0": "The Misty Node is fully untied."
   }
  },
  {
   "type": "checks",
   "id": "log",
   "label": "Campaign Log (Dragon’s Trial)",
   "items": [
    "A Hero has the “Sowing Winds” Outcome – each orange Rune drawn: Party Leader receives a Curse Cube",
    "A Hero has the “Adamant” Outcome – each orange Rune drawn: Party Leader receives CLEANSE 1",
    "Party Leader took the Sigil of Narang'Erel card (reward)"
   ],
   "note": "Outcomes left on the log after the choice at the end of Chapter 12."
  }
 ],
 "rewards": "The Party Leader takes the <b>Sigil of Narang'Erel</b> card from the Adventure deck. (Chapter 12’s own reward is received at the end of Interlude 03.)",
 "next": "Interlude 03 – The Hand of Fate (page 60)"
};
