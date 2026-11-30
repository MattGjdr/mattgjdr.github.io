window.CHAPTER = {
 "id": "ch11",
 "kind": "Campaign",
 "number": "11",
 "title": "The Haunting",
 "pages": "48–51",
 "header": "img/ch11-header.jpg",
 "setup": "img/ch11-setup.jpg",
 "setupNote": "Table space 84 × 56 cm, Dungeon Tray 1 only, with Maps E4-F and B4-B. Door 01 is on the top edge of Map E4-F, next to the Undead King Haunting. Monsters marked 2+, 3+, 4+, 5+ are placed only with that many players or more. Sequential Chapter: keep your Hero Boards and Initiative Track from Chapter 10 (or redraw the noted number of Runes, see “Start the Adventure”).",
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
  "klee": {
   "name": "Counselor Klee",
   "engine": "kokoro",
   "voice": "bm_fable",
   "speed": 0.95
  },
  "undeadking": {
   "name": "The Undead King",
   "engine": "kokoro",
   "voice": "am_eric",
   "speed": 0.85,
   "fx": "ghost"
  }
 },
 "checklist": [
  "Sequential Chapter: if you continue straight from Chapter 10, keep your Hero Boards and the Initiative Track as they are (Rune card face A up). If you start a new session, redistribute the noted Curse and Trauma Cubes and draw the noted number of Runes onto the Initiative Track (without placing Darkness tiles).",
  "Build the map as shown: Dungeon Tray 1 with Map E4-F, and Map B4-B below it. Door 01 (Locked) on the top edge of E4-F.",
  "Place the Pile of Runes (a stack of one Rune of each color, taken from the Initiative Track) on the top-left tile of E4-F – this is a Misty Node.",
  "Place the Undead King Haunting on the top-right tile of E4-F, next to Door 01, with 12 Health. Place the Undead King Haunting Scenario card at the end of the Initiative Track, together with the Darkness Hunting Rune card. Don’t use its Boss Attack cards.",
  "Use the Apparitions from the Adventure deck: Murderous Apparition (Shadow Vampire miniature), Drifter Apparition (Executioner) and Manifestation of Wrath (Shadow Knight).",
  "Place the Monsters: 1 1 Murderous Apparition, 2 2+: Drifter Apparition, 3 3+: Murderous Apparition, 4 4+: Drifter Apparition, 5 5+: Murderous Apparition.",
  "Place the Heroes on the starting spaces (*) on Map B4-B.",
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
   "html": "<b>Fail</b> immediately if a Hero receives more Curse Cubes or Trauma Cubes than they can hold, or if the <b>last Rune</b> in the bag is drawn.<br><b>Win</b> when a player reads an entry that says “The adventure ends here” (in “End of the Adventure – Your Name”)."
  },
  {
   "title": "Spiritual Realm – Engulfing Mists (from page 45)",
   "html": "Darkness isn’t present in the Spiritual Realm, but the Mists are dangerous. <b>Darkness tiles deal no damage</b>, but all their other effects apply (HIT penalty, Monster damage boost, Class Ability interactions…). Crush damage becomes <b>STUN</b>. If a Map tile becomes completely covered by Darkness tiles (or just its revealed part, if under a Tray), <b>remove it</b> from the board with every character and object on it; characters removed this way are defeated."
  },
  {
   "title": "Spiritual Realm – Apparitions (from page 45)",
   "html": "Special Monsters replace the regular ones. Take the <b>Murderous Apparition</b>, <b>Drifter Apparition</b> and <b>Manifestation of Wrath</b> cards from the Adventure deck; they use the <b>Shadow Vampire</b>, <b>Executioner</b> and <b>Shadow Knight</b> miniatures."
  },
  {
   "title": "Spiritual Realm – Water Mirrors (from page 45)",
   "html": "Water tiles are shallow and easily walkable: do <b>not</b> apply SLOW when a character steps on them."
  },
  {
   "title": "Special mechanic – Misty Nodes",
   "html": "The Heroes’ time in the Spiritual Realm is running out. Every time a <b>Pile of Runes</b> is shown in a Setup, create it by taking <b>one Rune of each color from the Initiative Track</b>. Untying these knots extends your stay."
  },
  {
   "title": "Special mechanic – Tie Breaker",
   "html": "To untie a Misty Node, a Hero adjacent to a Pile of Runes may <b>Expend 1 AC</b>: return a number of Runes of their choice from that pile to the bag equal to <b>6 minus the number of Heroes</b>, and gain <b>FOCUS 1</b> or <b>CLEANSE 1</b>. This counts as a <b>Cube Action</b> and can’t be taken if at least one Monster is adjacent to that Rune pile."
  },
  {
   "title": "Special mechanic – The Haunting",
   "html": "The Undead King keeps spawning and disappearing. Each time it is summoned, set its Health as the summoning instructions say, but <b>don’t use its Boss Attack cards</b>. Instead, place the <b>Undead King Haunting</b> Scenario card at the end of the Initiative Track (with the Darkness Hunting Rune card). Whenever a Rune is <b>drawn</b> (not revealed any other way), apply the card’s effects – at most <b>once per turn</b>. When the Undead King Haunting is defeated or unsummoned, remove it from the board; the card’s effects are suspended until it reappears. Conditions placed on it (that it isn’t immune to) take effect when the Initiative Marker reaches the Rune card at the bottom of the track. <b>The Undead King has 12 Health at this time.</b>"
  },
  {
   "title": "Special rule – Locked Doors",
   "html": "<b>Door 01</b> is Locked until the last enemy is defeated."
  },
  {
   "title": "Adventure tips – Sequential Chapter",
   "html": "No Camp Phase after this adventure (and none in the Spiritual Realm, see Interlude 02 – The Realm Shift). Save Rune time and be as fast as you can. The end-of-adventure instructions explain how to carry over to Chapter 12."
  },
  {
   "title": "FAQ: Not enough Runes to form a Misty Node",
   "tone": "faq",
   "html": "If the Initiative Track lacks Runes of one or more colors when you form a Misty Node, form it with only the available colors. Example: with only orange, blue and grey Runes on the Track, the Node has just those three."
  },
  {
   "title": "FAQ: Counselor’s special powers (from Chapter 10)",
   "tone": "faq",
   "html": "The final interaction of Chapter 10 (Book of Interactions page 26) gave the <b>Party Leader only</b> a Status with a special Minor Action for this adventure – use it as written:<br>• <b>“Help Yourself”</b> (#131): SELF, CURSE 1 to return an entire revealed Pile of Runes (on the board, not the Initiative Track) to the bag and gain FOCUS 1.<br>• <b>“Double Check”</b> (#132): SELF, CURSE 1 to remove one Darkness tile you are on top of and gain FOCUS 1.<br>• <b>“Aggressive Approach”</b> (#133): SELF, CURSE 1 to unsummon an Undead King Haunting."
  },
  {
   "title": "FAQ: When does the adventure end?",
   "tone": "faq",
   "html": "The book gives no explicit Event Trigger for “End of the Adventure – Your Name”. Its text begins with the last blow driven into the Undead King Haunting, and Door 01 unlocks when the last enemy is defeated, so read it once <b>the last enemy – including the Undead King Haunting – is defeated</b>. How the Haunting is re-summoned is printed on its Scenario card, not in the book."
  }
 ],
 "scenes": [
  {
   "id": "intro",
   "tab": "story",
   "title": "The Haunting",
   "kicker": "Read aloud before setup",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Counselor Klee tells you everything he knows, as if he is revelling in seeing Daren begging for his help. While the words pour out of his mouth, below your feet the water mirror begins forming again, solid as if you were walking over the sea, mists rising as a curtain around you.",
      "audio": "audio/ch11/intro_00_00_narrator_f03ce8ef40.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "...the phylactery, in turn, needs to be put between the hip bones of his mother, from where it never should leave—for the foul magic enchanting it also binds it,",
      "audio": "audio/ch11/intro_01_00_klee_0e63026132.mp3"
     },
     {
      "who": "narrator",
      "text": "the Counselor continues.",
      "audio": "audio/ch11/intro_01_01_narrator_338c705a12.mp3"
     },
     {
      "who": "klee",
      "text": "If you want my opinion, this part seems to be a fallacy. Moreover, you know how superstitions work: simple-minded folk are obsessed with woods and graveyards.",
      "audio": "audio/ch11/intro_01_02_klee_ea2af19a86.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "As you think about it, a thick wood begins to form, surrounding you both.",
      "audio": "audio/ch11/intro_02_00_narrator_158490b45f.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "In either case, Gilgamesh, the man who vanquished a lich in the past, wrote in his journal that he found the phylactery in the hip bones of his foe’s mother, one of the Old Amiran queens. Maybe the myth spawned there,",
      "audio": "audio/ch11/intro_03_00_klee_a077395661.mp3"
     },
     {
      "who": "narrator",
      "text": "Klee justifies, even though he doesn’t realize the title that your contemporary enemy holds.",
      "audio": "audio/ch11/intro_03_01_narrator_df4383fcb5.mp3"
     },
     {
      "who": "klee",
      "text": "To be honest with you, wanderer, this lich you face today may be the very same from my story...",
      "audio": "audio/ch11/intro_03_02_klee_7d87c37058.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "The pieces seem to fall into place, at last: the Undead King is an enemy from Old Amira, which explains his claim to the crown. However, it remains to be seen how you can find the lost phylactery, and how the Darkness is associated with it all. But then, to answer your first question, you ask what everyone in Valarai wants to know...",
      "audio": "audio/ch11/intro_04_00_narrator_c39d983bc3.mp3"
     }
    ],
    [
     {
      "who": "undeadking",
      "text": "What’s my name?",
      "audio": "audio/ch11/intro_05_00_undeadking_7834d350bd.mp3"
     },
     {
      "who": "narrator",
      "text": "a husky, unmistakable laughter echoes through the mists, sending a shiver down your spine. Suddenly, there you are: in the woods near Blackriver, just before arriving at James Eerst’s Keep.",
      "audio": "audio/ch11/intro_05_01_narrator_0f85f7db86.mp3"
     },
     {
      "who": "undeadking",
      "text": "You want to know my name, mortal? Is that it?",
      "audio": "audio/ch11/intro_05_02_undeadking_437353bf73.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "It is the Undead King, as you imagined and feared, passing through the trees like a true wraith, haunting you. Unlike you—who cannot see any sign of the counselor—he isn’t alone...",
      "audio": "audio/ch11/intro_06_00_narrator_c8a9ed9c20.mp3"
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
      "audio": "audio/ch11/start_00_00_rules_ec8189a8f9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "To save space here, because of the complexity of special mechanics in the Spiritual Realm, the Special Mechanics - Engulfing Mists, Apparitions, and Water Mirrors aren't described here. However, they are still active, and you can refer to their specifications in the text box on page 45.",
      "audio": "audio/ch11/start_01_00_rules_c5a9855832.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Throughout this adventure, the Undead King will be spawning and disappearing from the board. The Undead King has 12 Health at this time.",
      "audio": "audio/ch11/start_02_00_rules_808743f7ef.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "This is a Sequential Chapter, so the Camp Phase will not take place after the end of this Adventure. Therefore, you may prepare yourself and save Rune time, trying to be as fast as you can. You will find more instructions on how to proceed after the end of this Adventure.",
      "audio": "audio/ch11/start_03_00_rules_42d15831cd.mp3"
     }
    ]
   ],
   "choices": [
    "end-name"
   ],
   "choiceNote": "No trigger is printed; most likely when the last enemy, including the Undead King Haunting, is defeated."
  },
  {
   "id": "end-name",
   "tab": "ending",
   "title": "End of the Adventure – Your Name",
   "kicker": "Read when the last blow is driven into the Undead King Haunting",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Then, in the same sudden manner that it appeared, the haunted silhouette of the Undead King disappears in a pale cloud as the last blow is driven into it. All that is left is the infamous, cadaverous laughter that echoes from nowhere.",
      "audio": "audio/ch11/end-name_00_00_narrator_5427facee1.mp3"
     }
    ],
    [
     {
      "who": "undeadking",
      "text": "Don’t be so hasty in celebrating your victory,",
      "audio": "audio/ch11/end-name_01_00_undeadking_d1e408c1d1.mp3"
     },
     {
      "who": "narrator",
      "text": "your enemy provokes you.",
      "audio": "audio/ch11/end-name_01_01_narrator_38fdb8aa4d.mp3"
     },
     {
      "who": "undeadking",
      "text": "You have accomplished nothing! You know that the battle that matters is happening in another Realm. There, I am indestructible!",
      "audio": "audio/ch11/end-name_01_02_undeadking_bed84eee6c.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "But you know he isn’t. You know that someone defeated him once, and to repeat the feat, you’ll need to find his phylactery. The task won’t be easy, for sure, and time is against you. But, at least, you know where to start—because you know the story of the man behind the nickname.",
      "audio": "audio/ch11/end-name_02_00_narrator_ce2d7794af.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "More laughter echoes, answering your assumptions.",
      "audio": "audio/ch11/end-name_03_00_narrator_326b0b5de0.mp3"
     }
    ],
    [
     {
      "who": "undeadking",
      "text": "Bahabal? You’re wrong, foolish mortal. That is someone I once was. But Gilgamesh destroyed me. Now I am someone else, and you know this: I am Yithzak! Just one among thousands who were born in Daren in the last millennium...",
      "audio": "audio/ch11/end-name_04_00_undeadking_04457432b7.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Remove all Runes that are still on the board and place them on the Initiative Track. The adventure ends here. You may read “After the Adventure – A Lover’s Request” below.",
      "audio": "audio/ch11/end-name_05_00_rules_ff4c67d3da.mp3"
     }
    ]
   ],
   "choices": [
    "after"
   ]
  },
  {
   "id": "after",
   "tab": "ending",
   "title": "After the Adventure – A Lover’s Request",
   "kicker": "Read right after the adventure (no Camp Phase)",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Thus, without much ado, the Undead King told you his true name.",
      "audio": "audio/ch11/after_00_00_narrator_ccf742ddee.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Maybe you won’t ever understand his motivations, but that doesn’t matter at the moment. What really matters is that, once again, you received an answer that doesn’t bring you to any conclusion, just more questions.",
      "audio": "audio/ch11/after_01_00_narrator_e39aa852c9.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "Yithzak...",
      "audio": "audio/ch11/after_02_00_klee_0d63c64cdb.mp3"
     },
     {
      "who": "narrator",
      "text": "repeats the counselor, appearing again. At this point, the mists are shifting once more, and the floor under your feet dissolves to form the mirrored surface you already know.",
      "audio": "audio/ch11/after_02_01_narrator_6a42c596b7.mp3"
     },
     {
      "who": "klee",
      "text": "...That was unexpected.",
      "audio": "audio/ch11/after_02_02_klee_847284b0fd.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Wishing you had never had to hear that name, you question the authenticity of what the Undead King said, and point out that all of it could be a mischief, a last resort to try and divert you from your correct path.",
      "audio": "audio/ch11/after_03_00_narrator_332ffa9b58.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "You’ve tried, anytime, lying to yourself? Haunts can’t lie. I don’t know if what it said to you is true or not, but I know that this is what you believe,",
      "audio": "audio/ch11/after_04_00_klee_0457cfa0bc.mp3"
     },
     {
      "who": "narrator",
      "text": "Klee answers, as the mists roll slowly towards you.",
      "audio": "audio/ch11/after_04_01_narrator_b76dad7fbf.mp3"
     }
    ],
    [
     {
      "who": "klee",
      "text": "Your time is running out, wanderer, and now it’s my turn,",
      "audio": "audio/ch11/after_05_00_klee_316455a4a2.mp3"
     },
     {
      "who": "narrator",
      "text": "your guide adds as the mists swallow him, leaving only his voice.",
      "audio": "audio/ch11/after_05_01_narrator_e8dbe946fb.mp3"
     },
     {
      "who": "klee",
      "text": "I told you the forgotten stories of Old Amira, and helped you know the enemy when everyone else couldn’t. Therefore, I deem myself worthy of asking you a favor, in exchange: place my heart where it belongs,",
      "audio": "audio/ch11/after_05_02_klee_b565c67828.mp3"
     },
     {
      "who": "narrator",
      "text": "he continues, telling you another disturbing story.",
      "audio": "audio/ch11/after_05_03_narrator_117c6d6196.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "The counselor shared a bed with the Queen until her last days— Another character flaw that makes you doubt your decision to trust the man. However, according to him, from that unlikely relationship in face of their uneven ages, true love was born. He kept a locket given to him by her with him, a reminder of their bond, and had it stitched into his own body the night before his execution. All that Klee wants from you is that the locket be put to rest near his beloved dame’s remains; Something that could bring him some comfort in the eternity he will face, stuck in the Spiritual Realm.",
      "audio": "audio/ch11/after_06_00_narrator_1ae0a1f06e.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Unfortunately, you are too shocked to say anything.",
      "audio": "audio/ch11/after_07_00_narrator_61b622d80e.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader writes down the “A Lover’s Request” Outcome on their Campaign Log.",
      "audio": "audio/ch11/after_08_00_rules_862639a0fe.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Also this is a Sequential Chapter and thus there will be no Camp Phase between this adventure and the next one. The procedures for ending this game session and for going forward to the next one will be a little different from normal. Now, every Hero must carefully, in order, complete the following instructions:",
      "audio": "audio/ch11/after_09_00_rules_e066b412a3.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "First, take the appropriate reward for this adventure’s conclusion, as described below.",
      "audio": "audio/ch11/after_10_00_rules_0eadaea9a1.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Next, take a Free Recall Action, recover all your Health, and remove all Conditions affecting the Heroes and Resource Tokens you have. Pets are dismissed between the two adventures, while Companions are kept.",
      "audio": "audio/ch11/after_11_00_rules_ecfadf3288.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If you aren’t ending the game session right now, keep your Hero Board and the Initiative Track as they are now, with the only exception of adjusting the Rune Card so face “A” is up (if it isn’t already). Finally, you can undo all Setups from the board, and carry on to the next adventure, starting turns normally from the first card placed on the Initiative Track.",
      "audio": "audio/ch11/after_12_00_rules_72992e30e9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Otherwise, if you’re ending the game session right now, note in the Campaign Log the quantity of Curse Cubes and Trauma Cubes that you have. At the start of the next adventure, you will redistribute them to your board again (you don’t need to place them exactly in the same skills where they are now).",
      "audio": "audio/ch11/after_13_00_rules_b9be5bab29.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Finally, do the same with the Runes that are on the Initiative Track: note their quantity and, at the start of the next adventure, draw the same number of Runes from the bag and place them on the Track, but don’t place any Darkness tiles on the board. Also, the quantity of Runes of each color doesn’t need to follow the same set-up as at the end of this Adventure (it can be random).",
      "audio": "audio/ch11/after_14_00_rules_5a1f51889d.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Rewards: Every player chooses and unlocks a level 1 Hero Skill or Dungeon Role Skill for their Hero.",
      "audio": "audio/ch11/after_15_00_rules_ae5dbace1d.mp3"
     }
    ]
   ]
  }
 ],
 "interactions": [],
 "trackers": [
  {
   "type": "status",
   "id": "uk",
   "label": "Undead King Haunting",
   "states": [
    "ON THE BOARD",
    "UNSUMMONED",
    "DEFEATED"
   ],
   "note": "12 Health. While it is on the board, apply its Scenario card once per turn whenever a Rune is drawn; suspended while it is gone.",
   "alerts": {
    "DEFEATED": "If no enemies are left, read “End of the Adventure – Your Name”."
   }
  },
  {
   "type": "counter",
   "id": "ukhp",
   "label": "Undead King Health",
   "min": 0,
   "max": 12,
   "start": 12,
   "note": "12 Health at this time; reset as the summoning instructions say when it reappears.",
   "alerts": {
    "0": "The Undead King Haunting is defeated: remove it from the board."
   }
  },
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
   "label": "Runes left in the Misty Node",
   "min": 0,
   "max": 5,
   "start": 5,
   "note": "One of each color from the Initiative Track (fewer if a color is missing). Tie Breaker: Expend 1 AC to return 6 − number of Heroes Runes to the bag.",
   "alerts": {
    "0": "The Misty Node is untied."
   }
  },
  {
   "type": "status",
   "id": "door",
   "label": "Door 01",
   "states": [
    "LOCKED",
    "UNLOCKED"
   ],
   "note": "Locked until the last enemy is defeated."
  },
  {
   "type": "checks",
   "id": "log",
   "label": "Campaign Log",
   "items": [
    "Party Leader has “Help Yourself” (#131, Ch10)",
    "Party Leader has “Double Check” (#132, Ch10)",
    "Party Leader has “Aggressive Approach” (#133, Ch10)",
    "“A Lover’s Request” Outcome written down (end of adventure)"
   ],
   "note": "A plugin could track the Undead King Haunting card trigger (once per turn) and the Misty Node per color."
  }
 ],
 "rewards": "Every player chooses and unlocks a <b>level 1 Hero Skill</b> or <b>Dungeon Role Skill</b> for their Hero. The Party Leader writes down the <b>“A Lover’s Request”</b> Outcome.",
 "next": "Chapter 12 – The Closure (page 52)"
};
