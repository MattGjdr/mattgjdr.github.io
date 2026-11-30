window.CHAPTER = {
 "id": "ch10",
 "kind": "Campaign",
 "number": "10",
 "title": "The Journey To Nowhere",
 "pages": "44–47",
 "header": "img/ch10-header.jpg",
 "setup": "img/ch10-setup.jpg",
 "setupNote": "Table space 84 × 56 cm, Dungeon Tray 1 with Maps E3-F and C3-B. Panel 1 is the starting setup (Heroes on the * spaces). Panel 2 is the Monster setup added by “Lurkers in the Fog”: the scythe icons are Drifter Apparitions (Executioner), the others Murderous Apparitions (Shadow Vampire); numbers 2–5 are placed only with that many players or more. Panel 3 is the board after “Timely Intervention”: E10-F replaces E3-F, Door 01 between E10-F and C3-B, new Hero starting spaces (*).",
 "cast": {
  "narrator": {
   "name": "Narrator",
   "engine": "kokoro",
   "voice": "bm_george",
   "speed": 0.95
  },
  "tharmagar": {
   "name": "Tharmagar",
   "engine": "kokoro",
   "voice": "bm_lewis",
   "speed": 0.9
  },
  "rules": {
   "name": "Rules",
   "engine": "kokoro",
   "voice": "af_heart",
   "speed": 1.0
  },
  "demera": {
   "name": "Demera Kaz, the Valkyrie",
   "engine": "kokoro",
   "voice": "bf_isabella",
   "speed": 0.95
  },
  "apparition": {
   "name": "A hoarse voice in the mists (apparition)",
   "engine": "kokoro",
   "voice": "am_echo",
   "speed": 0.9,
   "fx": "ghost"
  },
  "tania": {
   "name": "Tania, the Axemaiden",
   "engine": "kokoro",
   "voice": "bf_emma",
   "speed": 1.0
  },
  "klee": {
   "name": "Counselor Klee",
   "engine": "kokoro",
   "voice": "bm_fable",
   "speed": 0.95
  }
 },
 "checklist": [
  "Spiritual Realm (from Interlude 02): Consumables and Epic Items are out of the Chest deck, stashed Items are set aside, and Heroes play with their equipped Items only.",
  "Build the map as shown (panel 1): Dungeon Tray 1 with Map E3-F, plus Map C3-B. No Doors and no Monsters yet.",
  "Take the Murderous Apparition, Drifter Apparition and Manifestation of Wrath cards from the Adventure deck. Their miniatures are the Shadow Vampire, Executioner and Shadow Knight.",
  "Place the Heroes on the starting spaces (*) on E3-F.",
  "Stirring Darkness: take 3 Runes of each color from the bag (15 total) and place them on the Initiative Track – do NOT place their Darkness tiles.",
  "Place the Darkness Hunting Rune card, face A up, at the end of the Initiative Track."
 ],
 "rules": [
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
   "html": "<b>Fail</b> immediately if a Hero receives more Curse Cubes or Trauma Cubes than they can hold, or if the <b>last Rune</b> in the bag is drawn.<br><b>Win</b> when a player reads an entry that says “The adventure ends here” (#131, #132 or #133 on Book of Interactions page 26)."
  },
  {
   "title": "Special mechanic – Engulfing Mists",
   "html": "There is no Darkness in the Spiritual Realm, but the Mists are dangerous. <b>Darkness tiles deal no damage</b>; all their other effects still apply (HIT penalty, Monster damage boost, interactions with Class Abilities…). Crush damage becomes <b>STUN</b>. If a Map tile becomes <b>completely covered</b> by Darkness tiles (or just its revealed part, if under a Tray), remove it from the board with every character and object on it – removed characters count as <b>defeated</b>."
  },
  {
   "title": "Special rule – Apparitions",
   "html": "Special Monsters replace the regular ones: <b>Murderous Apparition</b> (Shadow Vampire miniature), <b>Drifter Apparition</b> (Executioner miniature) and <b>Manifestation of Wrath</b> (Shadow Knight miniature). Take their cards from the Adventure deck."
  },
  {
   "title": "Special rule – Water Mirrors",
   "html": "Water tiles are shallow and easily walkable: do <b>not</b> apply SLOW when a character steps on them."
  },
  {
   "title": "Special preparation – Stirring Darkness",
   "html": "Before playing, take <b>3 Runes of each color</b> from the bag (15 Runes) and place them on the Initiative Track. Do <b>not</b> place their Darkness tiles."
  },
  {
   "title": "Event trigger – Lurkers in the Fog",
   "html": "When the <b>first Rune is drawn</b> and placed on the Initiative Track, read “Special Event – Lurkers in the Fog” (page 46). Runes revealed by MANIFEST or added by Stirring Darkness do not count as drawn. That event adds the Apparitions; when the <b>last enemy is defeated</b>, read “Special Event – Timely Intervention”, which changes the map and opens Book of Interactions <b>page 24</b>."
  },
  {
   "title": "Sequential Chapter – no Camp Phase",
   "html": "No Camp Phase after this Adventure (Chapters 10–12 are in the Spiritual Realm, see Interlude 02), so save Rune time and be fast. The end-of-adventure steps are on the Ending tab: Free Recall + full Health, remove Conditions, keep Resource tokens and Companions, dismiss pets; keep Hero boards and the Initiative Track (Rune card back to face A), or note CC/TC and the Rune count if you stop the session."
  },
  {
   "title": "FAQ: When do we read “Diplomacy Time”?",
   "tone": "faq",
   "html": "The Adventure Book prints “End of the Adventure – Diplomacy Time” (page 47, Book of Interactions <b>page 26</b>) but no trigger for it. The page 24 outcomes don’t send you there either. The new setup after Timely Intervention adds <b>Door 01</b> between E10-F and C3-B, and in #125 Tania points the way (“Go through that way, the path is safe”), so the most likely reading is: <b>read it when a Hero opens Door 01</b> (or simply right after the page 24 interaction, if your group prefers)."
  },
  {
   "title": "FAQ: Statuses last beyond this Chapter",
   "tone": "faq",
   "html": "The Statuses from pages 24 and 26 say they are removed “during the next Camp Phase”. Since Chapters 10–12 have no Camp Phase, they most likely stay active through Chapters 11 and 12. The <b>Manifestation of Wrath</b> is taken at setup but appears on no printed setup in this Chapter – keep its card and miniature at hand in case an effect summons it."
  }
 ],
 "scenes": [
  {
   "id": "intro",
   "tab": "story",
   "title": "The Journey To Nowhere",
   "kicker": "Read aloud before setup",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "At the following day’s first light, Tharmagar knocks at the door of your chambers, accompanied by a winged, muscular woman—one of the Valkyries. Sharing with them a kettle of infusions and a seat near the fire, you talk between sips to soften the blow that was coming.",
      "audio": "audio/ch10/intro_00_00_narrator_04cd402f18.mp3"
     }
    ],
    [
     {
      "who": "tharmagar",
      "text": "I’ve met the leaders of the Council once again. And I’ve questioned their assumptions,",
      "audio": "audio/ch10/intro_01_00_tharmagar_523cd29480.mp3"
     },
     {
      "who": "narrator",
      "text": "Tharmagar goes straight to the point.",
      "audio": "audio/ch10/intro_01_01_narrator_c46ce75815.mp3"
     },
     {
      "who": "tharmagar",
      "text": "But all the coincidences made them blind. Undead King or not, the Darkness wouldn’t bow to his will. Because of this, I know that we aren’t facing just a ‘revengeful necromancer.’ This is a cosmic invasion. To prove it, I’ll need to invoke means that Lochtiss would never resort to due to his pride... And also your help.",
      "audio": "audio/ch10/intro_01_02_tharmagar_dc735a16e8.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Then, he explains the presence of Demera Kaz: she is a shamaness, one of Hel’s sovereigns and well-versed in spirit magic. Klee was killed after refusing the Ascension Ritual, so his soul couldn’t pass through the Way of Arcana and remained bound to this plane. Yet, the Spiritual Realm lies in another dimension, a reality that cannot be perceived by the material one.",
      "audio": "audio/ch10/intro_02_00_narrator_95b40d888b.mp3"
     }
    ],
    [
     {
      "who": "demera",
      "text": "I can deliver you to the other side, Hero, but this won’t be an easy trip. Wandering in the mists may take you where you want, even nowhere,",
      "audio": "audio/ch10/intro_03_00_demera_841e95e991.mp3"
     },
     {
      "who": "narrator",
      "text": "the valkyrie explains.",
      "audio": "audio/ch10/intro_03_01_narrator_ef29928394.mp3"
     },
     {
      "who": "demera",
      "text": "There, the same trail may be a hundred yards or also hundred miles long; and time flows matching what you feel, and not what the seasons command. Straying away is easy, but finding someone is even easier.",
      "audio": "audio/ch10/intro_03_02_demera_f4b4167c5a.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Tharmagar’s plan is simple: If you manage to find the counselor’s soul there, then you have evidence that he hasn’t been revived, contrary to the assumptions of the High Priest.",
      "audio": "audio/ch10/intro_04_00_narrator_b3c7ebe258.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Despite not understanding very well what you have accepted, you let Demera put your body to sleep under powerful incenses and enchantments. When your eyes open again some time later, you are in a different place, where the ground is wet and only cloud-white mists swirl around you...",
      "audio": "audio/ch10/intro_05_00_narrator_705a1ed40f.mp3"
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
      "audio": "audio/ch10/start_00_00_rules_ec8189a8f9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Event Trigger – Lurkers in the Fog: When the first Rune is drawn and placed on the Initiative Track (Runes revealed due to MANIFEST or added due to Stirring Darkness do not count as drawn), read “Special Event – Lurkers in the Fog” on page 46.",
      "audio": "audio/ch10/start_01_00_rules_469a7102a9.mp3"
     }
    ]
   ],
   "choices": [
    "lurkers"
   ],
   "choiceNote": "When the first Rune is drawn and placed on the Initiative Track"
  },
  {
   "id": "lurkers",
   "tab": "play",
   "title": "Special Event – Lurkers in the Fog",
   "kicker": "When the first Rune is drawn and placed on the Initiative Track",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Mists.",
      "audio": "audio/ch10/lurkers_00_00_narrator_b0adc5c281.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Everywhere.",
      "audio": "audio/ch10/lurkers_01_00_narrator_236c1cc152.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "No matter where you look, except for the mysterious watery mirror under your feet, a thick fog obscures your sight, forming a roiling wall all around, seeming to swallow you up. Dense as the smoke from a fire, it seems to be impenetrable, and you ask yourself how anybody could travel through a place like this.",
      "audio": "audio/ch10/lurkers_02_00_narrator_d051de4c6c.mp3"
     }
    ],
    [
     {
      "who": "apparition",
      "text": "What is that?",
      "audio": "audio/ch10/lurkers_03_00_apparition_7aa0729ff1.mp3"
     },
     {
      "who": "narrator",
      "text": "echoes a hoarse voice, reverberating in the hollow vastness that your eyes cannot penetrate.",
      "audio": "audio/ch10/lurkers_03_01_narrator_8a305f4555.mp3"
     },
     {
      "who": "apparition",
      "text": "You do not belong here! This is the realm of the dead! Those who dare to disturb our rest, must share our fate...",
      "audio": "audio/ch10/lurkers_03_02_apparition_e585d5b9e5.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Demera Kaz forgot to mention that this realm has other dwellers: apparitions, filled with disdain for those still alive and breathing. The most curious thing about them, however, isn’t their existence or the deathly voice they have, but how you see them.",
      "audio": "audio/ch10/lurkers_04_00_narrator_9a3cca2e10.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Except for their spectral figures, like ghosts, they have exactly the same appearance that you imagined they would: not by accident, they appear to be Creatures of Darkness, the embodiment of enemies before your eyes...",
      "audio": "audio/ch10/lurkers_05_00_narrator_fcb47e95a1.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Add the following Setup (just to summon Monsters) and do not forget to read the Event Trigger.",
      "audio": "audio/ch10/lurkers_06_00_rules_23629fe173.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "1 Murderous Apparition (Shadow Vampire) and 1 Drifter Apparition (Executioner); 2+: Drifter Apparition (Executioner); 3+: Murderous Apparition (Shadow Vampire); 4+: Drifter Apparition (Executioner); 5+: Murderous Apparition (Shadow Vampire).",
      "audio": "audio/ch10/lurkers_07_00_rules_32476835b0.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Event Trigger – Timely Intervention: When the last enemy is defeated, read “Special Event – Timely Intervention” ahead in the next column.",
      "audio": "audio/ch10/lurkers_08_00_rules_5a3b7b4bdb.mp3"
     }
    ]
   ],
   "choices": [
    "timely"
   ],
   "choiceNote": "When the last enemy is defeated"
  },
  {
   "id": "timely",
   "tab": "play",
   "title": "Special Event – Timely Intervention",
   "kicker": "When the last enemy is defeated",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "The battle stretches on, and you are troubled, not knowing if you will be capable of defeating the apparitions before the mists swallow you for good.",
      "audio": "audio/ch10/timely_00_00_narrator_39ecb95ee9.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "And even if defeating them would change anything.",
      "audio": "audio/ch10/timely_01_00_narrator_07023bd594.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Nonetheless, as you prepare yourself to strike the final blow against the last of them, a mighty roar blares like thunder and an axe takes from you the taste of slaying your foe. The attack’s power is so great that the shockwave from it chases off the mists like a typhoon.",
      "audio": "audio/ch10/timely_02_00_narrator_6637856840.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "In the blink of an eye, much to your surprise, you find yourself in a completely different situation, without any clue of how it changed.",
      "audio": "audio/ch10/timely_03_00_narrator_9f95ea8514.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "The wind howls in what seems to be a spring morning in the foothills of a tall chain of mountains. You can feel the faltering ground of a thawing tundra where once stood the water mirror—and nothing makes sense to you anymore.",
      "audio": "audio/ch10/timely_04_00_narrator_c2e4f67b0a.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Standing in front of you, watching your amusement and confusion, is the warrior who made the attack, axe resting in her shoulders, a friendly face, and a pair of babies held close to her body. Lovely as a woman, fierce as a mother...",
      "audio": "audio/ch10/timely_05_00_narrator_bc34a1d640.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Remove all Heroes and all Darkness tiles from the board. Then, replace Map E3-F with Map E10-F, place Door 01 at the indicated position, and place the Heroes on their new starting positions.",
      "audio": "audio/ch10/timely_06_00_rules_293ab9d555.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Then, open the Book of Interactions to page 24. As a group, you and your partners must choose one option and proceed to its resolution. In case of a split decision, the Party Leader has the power to decide which of the tied choices will be taken.",
      "audio": "audio/ch10/timely_07_00_rules_08f868bac9.mp3"
     }
    ]
   ]
  },
  {
   "id": "end-diplomacy",
   "tab": "ending",
   "title": "End of the Adventure – Diplomacy Time",
   "kicker": "The book does not print the trigger – most likely when a Hero opens Door 01 (see the FAQ card)",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "And finally, there was the man you came here for. The former counselor to the Mage-King Ulthar: Klee, as you wished, right in front of you.",
      "audio": "audio/ch10/end-diplomacy_00_00_narrator_765735ff86.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "In the very moment I knew you were looking for me, I barely could believe it,",
      "audio": "audio/ch10/end-diplomacy_01_00_klee_6e6178856a.mp3"
     },
     {
      "who": "narrator",
      "text": "he says, as if he wants to show that he knows you are just passing through. His tone is assertive, firm. You wouldn’t, ever, say that this was just someone’s ghost.",
      "audio": "audio/ch10/end-diplomacy_01_01_narrator_ccb88ff582.mp3"
     },
     {
      "who": "klee",
      "text": "In my endless, tedious stay in this place, I’ve never been visited by someone from across the Veil. This was the reason I’ve allowed myself to be in your path.",
      "audio": "audio/ch10/end-diplomacy_01_02_klee_4f1c516e7f.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Saying this, he rises from his chair and moves towards you. You can’t deny it: his figure has its own majesty—Someone that really could be the Undead King, as Lochtiss suspects. But you know he isn’t. After all, wasn’t it exactly to prove this that Tharmagar made you come to the Spiritual Realm?",
      "audio": "audio/ch10/end-diplomacy_02_00_narrator_1931593b52.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "So, wanderer, you have my curiosity; and now, you have my attention,",
      "audio": "audio/ch10/end-diplomacy_03_00_klee_cc74dea92a.mp3"
     },
     {
      "who": "narrator",
      "text": "he resumes.",
      "audio": "audio/ch10/end-diplomacy_03_01_narrator_ed43d9ddfa.mp3"
     },
     {
      "who": "klee",
      "text": "What do you want from me?",
      "audio": "audio/ch10/end-diplomacy_03_02_klee_c0688779c8.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Open the Book of Interactions to page 26. As a group, you and your partners must choose one option and proceed to its resolution. In case of a split decision, the Party Leader has the power to decide which of the tied choices will be taken.",
      "audio": "audio/ch10/end-diplomacy_04_00_rules_2993ab2853.mp3"
     }
    ]
   ]
  },
  {
   "id": "after",
   "tab": "ending",
   "title": "After the Adventure – The King of Undeath",
   "kicker": "Read after #131, #132 or #133 (“The adventure ends here”)",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Without being capable of anticipating anything evil that someone’s soul could do, you tell everything to the Counselor—the whole truth: That an Undead King arose and brought with him the Darkness, restarting a war supposedly won a thousand years ago. The Doctrine of the Setting sun believes he, Klee, is the villain behind the necromancy, but Tharmagar suspects that he isn’t. That’s why the sage sent you here.",
      "audio": "audio/ch10/after_00_00_narrator_daa2fc5f6d.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Much to your surprise, after a brief silence, the man bursts out laughing. He was stern until that moment, so severe that you believed he agreed with your story.",
      "audio": "audio/ch10/after_01_00_narrator_96569dd326.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "So, after all these years, my executioners are still mulling over the verdict they gave me?",
      "audio": "audio/ch10/after_02_00_klee_b6b3609e38.mp3"
     },
     {
      "who": "narrator",
      "text": "he says, resuming a hard look.",
      "audio": "audio/ch10/after_02_01_narrator_96f603e255.mp3"
     },
     {
      "who": "klee",
      "text": "This seems like justice to you? I know it isn’t, because it wasn’t then. I was the whipping boy, chosen to justify the failed ambitions of Ulthar. Each and all of them know this. I didn’t face a tribunal, but a circus!",
      "audio": "audio/ch10/after_02_02_klee_df339aa7f0.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "It seems as if the sage’s suspicions were proven right: Klee was innocent of being the main perpetrator of the crime. And by the stars! The way he speaks, he could persuade you to believe he never practiced necromancy! His skill with words is undeniable, but you didn’t come to judge the dead...",
      "audio": "audio/ch10/after_03_00_narrator_e36950e2fc.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "Nevertheless, wanderer, consider yourself lucky. Because I know who—or, yes, even better, what—your Undead King is, or rather, King of Undeath. Heh, because I coveted myself to possess that power when I was alive.",
      "audio": "audio/ch10/after_04_00_klee_91133d945e.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "A shiver runs down your spine. What the counselor is about to say, you know, could be the most important speech of your entire life.",
      "audio": "audio/ch10/after_05_00_narrator_4cfa47d40c.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "A Lich! Or so our ancestors nicknamed him,",
      "audio": "audio/ch10/after_06_00_klee_072e210117.mp3"
     },
     {
      "who": "narrator",
      "text": "he continues, and you can feel the anxiety in his tone.",
      "audio": "audio/ch10/after_06_01_narrator_8dea04da15.mp3"
     },
     {
      "who": "klee",
      "text": "A powerful, undying creature, made by dark magic to be the sovereign over all the dead. Nonetheless, don’t think that becoming one of them is a feat for just any sorcerer. The price charged by this power is too high, and the ritual that bestows it to someone is almost impossible to reproduce.",
      "audio": "audio/ch10/after_06_02_klee_c23389a573.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "You know, now, that this conversation will be a long one. But, unfortunately, nothing in this place seems to lasts for long...",
      "audio": "audio/ch10/after_07_00_narrator_c58c680680.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "This is a Sequential Chapter and thus there will be no Camp Phase between this adventure and the next one. The procedures for ending this game session and for going forward to the next one will be a little different from normal. Now, every Hero must carefully, in order, complete the following instructions:",
      "audio": "audio/ch10/after_08_00_rules_7b01748af9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "First, take the appropriate reward for this adventure’s conclusion, as described below.",
      "audio": "audio/ch10/after_09_00_rules_0eadaea9a1.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Next, take a Free Recall Action and recover all your Health. Then, remove all Conditions affecting the Heroes, but retain any Resource tokens you have. Finally, pets are dismissed between the two adventures, while Companions are kept.",
      "audio": "audio/ch10/after_10_00_rules_07d5d3b8bd.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If you aren’t ending the game session right now, keep your Hero Board and the Initiative Track as they are now, with the only exception of adjusting the Rune Card so face “A” is up (if it isn’t already). Finally, you can undo all Setups from the board, and carry on to the next adventure, starting turns normally from the first card placed on the Initiative Track.",
      "audio": "audio/ch10/after_11_00_rules_72992e30e9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Otherwise, if you’re ending the game session right now, note in the Campaign Log the quantity of Curse Cubes and Trauma Cubes that you have. At the start of the next adventure, you will redistribute them to your board again (you don’t need to place them exactly in the same skills where they are now).",
      "audio": "audio/ch10/after_12_00_rules_b9be5bab29.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Finally, do the same with the Runes that are on the Initiative Track: note their quantity and, at the start of the next adventure, draw the same number of Runes from the bag and place them on the Track, but don’t place any Darkness tiles on the board. Also, the quantity of Runes of each color doesn’t need to follow the same set-up as at the end of this Adventure (it can be random).",
      "audio": "audio/ch10/after_13_00_rules_5a1f51889d.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Rewards: Each Hero unlocks a Class Ability.",
      "audio": "audio/ch10/after_14_00_rules_412a0e3475.mp3"
     }
    ]
   ]
  },
  {
   "id": "i117",
   "tab": "interaction",
   "title": "#117: Ask her what place this is",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Intrigued by the sudden change of surroundings, you ask the mother what place you are in.",
      "audio": "audio/ch10/i117_00_00_narrator_849c555e83.mp3"
     },
     {
      "who": "tania",
      "text": "Can’t you see? We’re in the Narang Range, that joins the Ragnar Mountains to the Solekk Mountains,",
      "audio": "audio/ch10/i117_00_01_tania_3b79b06e2c.mp3"
     },
     {
      "who": "narrator",
      "text": "she answers, but your confusion just increases. Shouldn’t that be where the Hellscar Desert is?",
      "audio": "audio/ch10/i117_00_02_narrator_59913c3d3b.mp3"
     },
     {
      "who": "tania",
      "text": "The question that matters the most, wanderer, isn’t ‘where you are?’, but ‘where do you want to go?’",
      "audio": "audio/ch10/i117_00_03_tania_7312ae415a.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You face a dilemma: As a group, you and your partners must choose one option and proceed to its resolution. In case of a split decision, the Party Leader has the power to decide which of the tied choices will be taken.",
      "audio": "audio/ch10/i117_01_00_rules_aea0ec1dce.mp3"
     }
    ]
   ],
   "choices": [
    "i119",
    "i120"
   ],
   "choiceNote": "Dilemma: choose one as a group; a tie is decided by the Party Leader."
  },
  {
   "id": "i118",
   "tab": "interaction",
   "title": "#118: Ask who she is",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Curious to know what a woman could be doing with her children in a place like this, you ask her who she is.",
      "audio": "audio/ch10/i118_00_00_narrator_e2d7c7f8b1.mp3"
     },
     {
      "who": "tania",
      "text": "My name is Tania, daughter of Aestrid, the Aelfar. I am one of the Axemaidens, vassals of Volar’Calix, the Everwinter,",
      "audio": "audio/ch10/i118_00_01_tania_3d0755b068.mp3"
     },
     {
      "who": "narrator",
      "text": "she answers proudly, although you can’t understand most of the names she mentions.",
      "audio": "audio/ch10/i118_00_02_narrator_ff92323ad3.mp3"
     },
     {
      "who": "tania",
      "text": "You seem lost. What are you doing here?",
      "audio": "audio/ch10/i118_00_03_tania_6dd15f3009.mp3"
     },
     {
      "who": "narrator",
      "text": "she gives a question back to you.",
      "audio": "audio/ch10/i118_00_04_narrator_610d8405ce.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You face a dilemma: As a group, you and your partners must choose one option and proceed to its resolution. In case of a split decision, the Party Leader has the power to decide which of the tied choices will be taken.",
      "audio": "audio/ch10/i118_01_00_rules_aea0ec1dce.mp3"
     }
    ]
   ],
   "choices": [
    "i121",
    "i122"
   ],
   "choiceNote": "Dilemma: choose one as a group; a tie is decided by the Party Leader."
  },
  {
   "id": "i119",
   "tab": "interaction",
   "title": "#119: I want to go where I can find Counselor Klee",
   "paragraphs": [
    [
     {
      "who": "tania",
      "text": "I don’t know this person, but if you know where you want to go, you need only to go ahead, and you’ll find him. When? That isn’t for sure. What you’ll find on your way there? That depends on you. Anyway, you will get to where you need to arrive. Here, we are always on some journey. Me, for instance, I’m going to Aelfar, taking my children away from the war,",
      "audio": "audio/ch10/i119_00_00_tania_8958582bb2.mp3"
     },
     {
      "who": "narrator",
      "text": "she explains, and only now you realize, sadly, that this is the soul of someone long-deceased.",
      "audio": "audio/ch10/i119_00_01_narrator_c55b01d07e.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader writes down the “Restrained” Status on their Campaign Log. As long as they have it (Statuses are removed during the next Camp Phase), all Heroes can use their green cubes as if they were blue or yellow cubes. Whenever a Hero uses a green cube to activate a Melee Skill that is NOT a Weapon Attack in this way, that Skill gains unlimited Range.",
      "audio": "audio/ch10/i119_01_00_rules_31a0dbf2a6.mp3"
     }
    ]
   ],
   "kicker": "Dilemma from #117"
  },
  {
   "id": "i120",
   "tab": "interaction",
   "title": "#120: I want to go back to Valarai",
   "paragraphs": [
    [
     {
      "who": "tania",
      "text": "The truth, wanderer, is that we never can go back. The stream of the river of time only flows forward, and here, when and where are the same thing,",
      "audio": "audio/ch10/i120_00_00_tania_b9e7c9495d.mp3"
     },
     {
      "who": "narrator",
      "text": "she replies.",
      "audio": "audio/ch10/i120_00_01_narrator_39c0d3ccb1.mp3"
     },
     {
      "who": "tania",
      "text": "When it’s time again to reach the same place from whence you came, you’ll arrive. But you’ll do this by going forward, too... Never forget this, and beware. The roads are long, and full of turns,",
      "audio": "audio/ch10/i120_00_02_tania_5def96fe3a.mp3"
     },
     {
      "who": "narrator",
      "text": "she concludes, and only now you realize, sadly, that this is the soul of someone long-deceased.",
      "audio": "audio/ch10/i120_00_03_narrator_893edfced6.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader writes down the “Cautious” Status on their Campaign Log. As long as they have it (Statuses are removed during the next Camp Phase), whenever a Hero without the “Warned” Status would be knocked out, that Hero may: SELF, CURSE 1. If they do, they must write down the “Warned” Status on their Campaign Log and drop to 1 Health instead.",
      "audio": "audio/ch10/i120_01_00_rules_75796011b1.mp3"
     }
    ]
   ],
   "kicker": "Dilemma from #117 or #124"
  },
  {
   "id": "i121",
   "tab": "interaction",
   "title": "#121: I came to look for someone, help me find him",
   "paragraphs": [
    [
     {
      "who": "tania",
      "text": "If you know who you need to find, eventually you’ll find him. The path may be winding, and you’ll see everything your heart longs for but you don’t yet know with your mind. The best advice I can give you is to keep walking, because the same mists that take you where you want to go can also drive you to places where you wouldn’t want to be,",
      "audio": "audio/ch10/i121_00_00_tania_43530025dc.mp3"
     },
     {
      "who": "narrator",
      "text": "she explains, and only now you realize, sadly, that this is the soul of someone long-deceased.",
      "audio": "audio/ch10/i121_00_01_narrator_c55b01d07e.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader writes down the “Truthful” Status on their Campaign Log. As long as they have it (Statuses are removed during the next Camp Phase), each Hero can hold two additional Curse Cubes on their board.",
      "audio": "audio/ch10/i121_01_00_rules_129013fa29.mp3"
     }
    ]
   ],
   "kicker": "Dilemma from #118 or #124"
  },
  {
   "id": "i122",
   "tab": "interaction",
   "title": "#122: Am I in Hel? Who’s this Everwinter or whatever?",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Puzzled by so many names and titles, you deflect the question posed to you and ask for the answers you need to understand where you are.",
      "audio": "audio/ch10/i122_00_00_narrator_5e8e38ca04.mp3"
     },
     {
      "who": "tania",
      "text": "I don’t know that place. But if it is around the Solekk Mountains, it’s the territory of Volar’Calix, the High Dragon Warden of the North,",
      "audio": "audio/ch10/i122_00_01_tania_7b0a5845c6.mp3"
     },
     {
      "who": "narrator",
      "text": "she answers, leaving you wondering now why you haven’t ever heard about any dragon living in this region before...",
      "audio": "audio/ch10/i122_00_02_narrator_01de7390e3.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If any Hero in the party follows the Path of Mystics or the Path of Nature, read Interaction #123. Otherwise, if no one does, read the resolution below:",
      "audio": "audio/ch10/i122_01_00_rules_c14cd964ec.mp3"
     }
    ],
    [
     {
      "who": "tania",
      "text": "...If Hel is where you must go, don’t worry. On this road, we always find who we seek. Just remember, always, to go forward, never staying behind,",
      "audio": "audio/ch10/i122_02_00_tania_64ca357d25.mp3"
     },
     {
      "who": "narrator",
      "text": "she concludes, waving goodbye.",
      "audio": "audio/ch10/i122_02_01_narrator_ab35c9558e.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader must write down the “Mistwalker” Status on their Campaign Log. As long as they have it (Statuses are removed during the next Camp Phase), whenever a Hero takes a Move Action, they may: SELF, CURSE 1. If they do, they remove their Hero from the board and place it on any revealed square of their choice instead of moving. This is considered “taking a Move Action” for purposes of triggering abilities.",
      "audio": "audio/ch10/i122_03_00_rules_3eef40f9d9.mp3"
     }
    ]
   ],
   "kicker": "Dilemma from #118",
   "choices": [
    "i123"
   ],
   "choiceNote": "Only if a Hero follows the Path of Mystics or the Path of Nature (read #123 instead of the resolution)."
  },
  {
   "id": "i123",
   "tab": "interaction",
   "title": "#123: In fact, you know why",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Then, in a glimpse of epiphany, you understand what’s happening: This is the soul of a long-deceased woman who lived centuries ago, and everything around her dates to that time, the world as she knew it. Every new encounter this place offers, you presume, will assume another form, from the cyclical reality that wraps every person, not so different from a dream... Or a prison.",
      "audio": "audio/ch10/i123_00_00_narrator_d73933a9ee.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader must write down the “Deep Understanding” Status on their Campaign Log. As long as they have it (Statuses are removed during the next Camp Phase), whenever any Hero chooses an Interaction, they may: SELF, CURSE 1. If they do, they may undo the Interaction they just read and choose another Interaction from that same scene again. They may use this ability only once per Interaction, and the Interaction that is backtracked in this way becomes available again.",
      "audio": "audio/ch10/i123_01_00_rules_af1268ceaa.mp3"
     }
    ]
   ],
   "kicker": "From #122, if a Hero follows the Path of Mystics or the Path of Nature"
  },
  {
   "id": "i124",
   "tab": "interaction",
   "title": "#124: Ask what those things were that attacked you",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Impressed, you ask the warrior what were those things you fought.",
      "audio": "audio/ch10/i124_00_00_narrator_fe403ba3b8.mp3"
     },
     {
      "who": "tania",
      "text": "They are spirits of those who didn’t find peace, consumed by unresolved matters they left behind. Because of this, they sow torment that afflicts themselves and everyone they meet. In fact, this agony is the only thing they know now,",
      "audio": "audio/ch10/i124_00_01_tania_ce9e09f262.mp3"
     },
     {
      "who": "narrator",
      "text": "she answers, inviting you to ask another question.",
      "audio": "audio/ch10/i124_00_02_narrator_2bb6448d00.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You face a dilemma: As a group, you and your partners must choose one option and proceed to its resolution. In case of a split decision, the Party Leader has the power to decide which of the tied choices will be taken.",
      "audio": "audio/ch10/i124_01_00_rules_aea0ec1dce.mp3"
     }
    ]
   ],
   "choices": [
    "i120",
    "i121"
   ],
   "choiceNote": "Dilemma: choose one as a group; a tie is decided by the Party Leader."
  },
  {
   "id": "i125",
   "tab": "interaction",
   "title": "#125: Just thank her for her help",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Relieved after your victory over this unknown enemy, you thank the warrior for her help.",
      "audio": "audio/ch10/i125_00_00_narrator_d2993a654c.mp3"
     },
     {
      "who": "tania",
      "text": "There isn’t anything to thank me for. You were in my path, and needed my help. I did only what I was taught to do,",
      "audio": "audio/ch10/i125_00_01_tania_2628f89724.mp3"
     },
     {
      "who": "narrator",
      "text": "she says, pointing the direction from whence she came.",
      "audio": "audio/ch10/i125_00_02_narrator_4aaf0402ac.mp3"
     },
     {
      "who": "tania",
      "text": "Go through that way, the path is safe. I need to resume my journey, but I think that I can give you a last boon. Take this, it will serve you more than me,",
      "audio": "audio/ch10/i125_00_03_tania_5d5e9fa733.mp3"
     },
     {
      "who": "narrator",
      "text": "she adds, biding you farewell after giving you a sack with some supplies that you may need.",
      "audio": "audio/ch10/i125_00_04_narrator_4e4a4cfd64.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader gains FOCUS 2 and up to two Heroes of their choice may each draw two Chest cards. Any Hero who draws a card in this way may use any of their Consumable Items (including the ones they just drew) to clear space if they need to.",
      "audio": "audio/ch10/i125_01_00_rules_d5a9152b1b.mp3"
     }
    ]
   ]
  },
  {
   "id": "i131",
   "tab": "interaction",
   "title": "#131: Ask him why he didn’t help you",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Breathing heavily, as if the exhaustion you’re feeling was real, you become angry about the negligence shown by the counselor to your fight, and demand he tell you why he didn’t help.",
      "audio": "audio/ch10/i131_00_00_narrator_51d1addd81.mp3"
     },
     {
      "who": "klee",
      "text": "And why would I?",
      "audio": "audio/ch10/i131_00_01_klee_4c2dad811b.mp3"
     },
     {
      "who": "narrator",
      "text": "he snaps back.",
      "audio": "audio/ch10/i131_00_02_narrator_e784f82439.mp3"
     },
     {
      "who": "klee",
      "text": "You are the one looking for me, not the opposite. Furthermore, I needed to see ‘what you are made of’ to evaluate if you would be worthy of my time,",
      "audio": "audio/ch10/i131_00_03_klee_1ca5104a1c.mp3"
     },
     {
      "who": "narrator",
      "text": "he states, mocking you. Now you understand that this truly is the man you came here for; and also why he didn’t have any friends when alive.",
      "audio": "audio/ch10/i131_00_04_narrator_a333c32db9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader must write down the “Help Yourself” Status on their Campaign Log. As long as they have it (Statuses are removed during the next Camp Phase), as a Minor Action, they may: SELF, CURSE 1 to return an entire revealed Pile of Runes (that is on the board, not the Initiative Track) to the bag and gain FOCUS 1.",
      "audio": "audio/ch10/i131_01_00_rules_bc7bebb465.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The adventure ends here. You may read “After the Adventure – The King of Undeath” on page 47.",
      "audio": "audio/ch10/i131_02_00_rules_a3bdf668c2.mp3"
     }
    ]
   ],
   "choices": [
    "after"
   ],
   "choiceNote": "The adventure ends here."
  },
  {
   "id": "i132",
   "tab": "interaction",
   "title": "#132: Confirm the counselor’s identity",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Knowing that caution never hurts, even with all signs pointing to this man being the one you came here for, you decide to be sure of that.",
      "audio": "audio/ch10/i132_00_00_narrator_d146e6853d.mp3"
     },
     {
      "who": "klee",
      "text": "Yes, yes. I am Counselor Klee. The question isn’t who I am, or why I’m here; but what the hell is happening that is so extreme that men need to send someone to disturb me even in the afterlife.",
      "audio": "audio/ch10/i132_00_01_klee_770878ba85.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader must write down the “Double Check” Status on their Campaign Log. As long as they have it (Statuses are removed during the next Camp Phase), as a Minor Action, they may: SELF, CURSE 1 to remove one Darkness tile they are on top of and gain FOCUS 1.",
      "audio": "audio/ch10/i132_01_00_rules_aad8c25129.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The adventure ends here. You may read “After the Adventure – The King of Undeath” on page 47.",
      "audio": "audio/ch10/i132_02_00_rules_a3bdf668c2.mp3"
     }
    ]
   ],
   "choices": [
    "after"
   ],
   "choiceNote": "The adventure ends here."
  },
  {
   "id": "i133",
   "tab": "interaction",
   "title": "#133: Attack the Counselor",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Stirred by the heat of battle still, you take the Counselor as a foe and jump towards him. However, just as you make the first step, driven by the anger in your eyes, he pleads for you to restrain yourself:",
      "audio": "audio/ch10/i133_00_00_narrator_934b0b2fe0.mp3"
     },
     {
      "who": "klee",
      "text": "Wait! It’s me, Counselor Klee! The man you came here for, isn’t it? Put down your weapons, the fight is over!",
      "audio": "audio/ch10/i133_00_01_klee_cc235c62d1.mp3"
     },
     {
      "who": "narrator",
      "text": "Then, realizing that you have accomplished the task, you calm yourself and relax your offensive stance. Fortunately for this curious figure...",
      "audio": "audio/ch10/i133_00_02_narrator_dd4ea865d4.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader must write down the “Aggressive Approach” Status on their Campaign Log. As long as they have it (Statuses are removed during the next Camp Phase), as a Minor Action, they may: SELF, CURSE 1 to unsummon an Undead King Haunting.",
      "audio": "audio/ch10/i133_01_00_rules_d956fbdae5.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The adventure ends here. You may read “After the Adventure – The King of Undeath” on page 47.",
      "audio": "audio/ch10/i133_02_00_rules_a3bdf668c2.mp3"
     }
    ]
   ],
   "choices": [
    "after"
   ],
   "choiceNote": "The adventure ends here."
  }
 ],
 "interactions": [
  {
   "label": "Tania, the Axemaiden",
   "page": 24,
   "image": "img/boi-24.jpg",
   "when": "After “Special Event – Timely Intervention” (choose one option as a group)",
   "options": [
    "i117",
    "i118",
    "i124",
    "i125"
   ],
   "hotspots": {
    "i117": [
     10,
     34
    ],
    "i118": [
     24,
     25
    ],
    "i124": [
     32,
     9
    ],
    "i125": [
     55,
     9
    ]
   }
  },
  {
   "label": "Counselor Klee",
   "page": 26,
   "image": "img/boi-26.jpg",
   "when": "At “End of the Adventure – Diplomacy Time” (choose one option as a group)",
   "options": [
    "i131",
    "i132",
    "i133"
   ],
   "hotspots": {
    "i131": [
     68,
     27
    ],
    "i132": [
     52,
     77
    ],
    "i133": [
     15,
     17
    ]
   }
  }
 ],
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
   "type": "checks",
   "id": "progress",
   "label": "Adventure progress",
   "items": [
    "First Rune drawn – “Lurkers in the Fog” read, Apparitions placed",
    "Last enemy defeated – “Timely Intervention” read, map changed",
    "Book of Interactions page 24 resolved",
    "“Diplomacy Time” read – Book of Interactions page 26 resolved"
   ],
   "note": "A plugin could walk through these stages and count the Apparitions left."
  },
  {
   "type": "checks",
   "id": "log",
   "label": "Campaign Log (Party Leader’s Statuses)",
   "items": [
    "“Restrained” (#119)",
    "“Cautious” (#120)",
    "“Truthful” (#121)",
    "“Mistwalker” (#122)",
    "“Deep Understanding” (#123)",
    "“Help Yourself” (#131)",
    "“Double Check” (#132)",
    "“Aggressive Approach” (#133)"
   ],
   "note": "Statuses are removed during the next Camp Phase – none until after Chapter 12."
  },
  {
   "type": "checks",
   "id": "warned",
   "label": "“Warned” Status (Cautious)",
   "items": [
    "Hero 1",
    "Hero 2",
    "Hero 3",
    "Hero 4",
    "Hero 5"
   ],
   "note": "With “Cautious”: a Hero without “Warned” who would be knocked out may SELF, CURSE 1 to drop to 1 Health instead, and becomes Warned."
  },
  {
   "type": "checks",
   "id": "seq",
   "label": "Sequential Chapter – before Chapter 11",
   "items": [
    "Each Hero unlocks a Class Ability (reward)",
    "Free Recall Action and recover all Health",
    "Remove all Conditions (keep Resource tokens)",
    "Dismiss pets (keep Companions)",
    "Rune card back to face A; undo Setups",
    "If stopping: note CC/TC and the number of Runes on the Initiative Track in the Campaign Log"
   ]
  }
 ],
 "rewards": "Each Hero unlocks a <b>Class Ability</b>.",
 "next": "Chapter 11 – The Haunting (page 48)"
};
