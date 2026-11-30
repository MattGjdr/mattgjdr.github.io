window.CHAPTER = {
 "id": "ch12",
 "kind": "Campaign",
 "number": "12",
 "title": "The Closure",
 "pages": "52–55",
 "header": "img/ch12-header.jpg",
 "setup": "img/ch12-setup.jpg",
 "setupNote": "First Setup. Table space 84 × 56 cm. Maps E10-F, E4-F, E2-B and E3-F with Dungeon Trays 1, 2 and 3 as shown (E4-F and E2-B lie on Tray 3). All four Door slots are marked “Door 00”: the Doors may go in any slot (Special Rule – Random Locked Doors). There isn’t any Pile of Runes in this First Setup. The Adventure Book does not show what lies behind the Doors.",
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
  "morlokin": {
   "name": "Morlokin, the blacksmith",
   "engine": "kokoro",
   "voice": "am_santa",
   "speed": 1.0
  },
  "keinz": {
   "name": "Ronald Keinz, the ranger",
   "engine": "kokoro",
   "voice": "am_liam",
   "speed": 1.0
  },
  "apparition": {
   "name": "The apparition",
   "engine": "kokoro",
   "voice": "am_echo",
   "speed": 0.9,
   "fx": "ghost"
  },
  "priest": {
   "name": "The priest of the West Wind",
   "engine": "kokoro",
   "voice": "am_michael",
   "speed": 0.95
  },
  "seer": {
   "name": "Claude, the Seer of Xereth",
   "engine": "kokoro",
   "voice": "am_adam",
   "speed": 0.95
  }
 },
 "checklist": [
  "Sequential Chapter: continue from Chapter 11. Keep your Hero boards and the Initiative Track as they are (Rune card face A up). If you ended the session after Chapter 11, redistribute the Curse and Trauma Cubes you noted, and draw the noted number of Runes onto the Initiative Track without placing Darkness tiles.",
  "Build the First Setup as shown: Maps E10-F, E4-F, E2-B and E3-F with Dungeon Trays 1, 2 and 3. Place a Door in each of the four “Door 00” slots (any Door in any slot).",
  "Place 2 Chest tokens (one on E4-F, one on E2-B) and the Event token on the center of the board (between E4-F and E2-B). It is “triggered by an interaction” and is also the Spawning Point for Monster Raid.",
  "Place the Monsters as shown: 1 Murderous Apparition (Shadow Vampire) and 1 Drifter Apparition (Executioner); 2+: Manifestation of Wrath (Shadow Knight), 3+: Manifestation of Wrath (Shadow Knight), 4+: Drifter Apparition (Executioner), 5+: Murderous Apparition (Shadow Vampire).",
  "Take the Murderous Apparition, Drifter Apparition and Manifestation of Wrath cards from the Adventure deck (Spiritual Realm – Apparitions).",
  "Place the Heroes on the starting spaces (*).",
  "Place the Darkness Hunting Rune card, face A up, at the end of the Initiative Track.",
  "Monster Raid: take the Mournful Apparition Scenario Monster card and place the Monster Raid Scenario card, face A up, above the end of the Initiative Track.",
  "Keep the Torment of Grief Commander Scenario Monster card, a Shadow Knight miniature and the Commander Attack cards at hand for “The Resentful Jailer”.",
  "There isn’t any Pile of Runes in this First Setup. Whenever a later Setup shows one, form it from one Rune of each color taken from the Initiative Track."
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
   "html": "<b>Fail</b> if a Hero receives more Curse Cubes or Trauma Cubes than they can hold, or the <b>last Rune</b> in the bag is drawn – but see <b>No Time for Goodbyes</b>: you do not restart, you read that ending instead.<br><b>Win:</b> the third “Certainty” Status triggers “Special Event – The Resentful Jailer”; defeat the Torment of Grief and read “End of the Adventure – An Unexpected Reunion”."
  },
  {
   "title": "Special mechanic set – Spiritual Realm",
   "html": "Still active from Chapter 10 (page 45):<br><b>Engulfing Mists:</b> Darkness tiles deal no damage, but all other effects apply (HIT penalty, Monster damage boost, Class Ability interactions). Crush damage becomes STUN. A Map tile completely covered by Darkness (or its revealed part, if under a Tray) is removed with everything on it; characters removed this way are defeated.<br><b>Apparitions:</b> use the Murderous Apparition, Drifter Apparition and Manifestation of Wrath cards instead of regular Monsters, with the Shadow Vampire, Executioner and Shadow Knight miniatures.<br><b>Water Mirrors:</b> water tiles are shallow and easily walkable – no SLOW."
  },
  {
   "title": "Special mechanic – Misty Nodes",
   "html": "Time in the Spiritual Realm is running out. Every time a <b>Pile of Runes</b> is shown in a Setup, create it by taking <b>one Rune of each color from the Initiative Track</b>. Untying these knots extends your stay. If a color is missing on the Track, form the Node with only the available colors (FAQ, page 51)."
  },
  {
   "title": "Special mechanic – Tie Breaker",
   "html": "To untie a Misty Node, a Hero adjacent to a Pile of Runes <b>Expends 1 AC</b>: return a number of Runes of their choice from that pile to the bag equal to <b>6 minus the number of Heroes</b>, and that Hero gains <b>FOCUS 1</b> or <b>CLEANSE 1</b>. This is a Cube Action and cannot be taken if a Monster is adjacent to that Rune."
  },
  {
   "title": "Special mechanic – Monster Raid",
   "html": "Take the <b>Mournful Apparition</b> Scenario Monster card and place the <b>Monster Raid</b> Scenario card, face A up, above the end of the Initiative Track. When the Initiative Marker reaches it, resolve its effects, then flip it. The <b>Event token</b> at the center of the board is the Spawning Point for these Monsters (you may skip the MANIFEST step)."
  },
  {
   "title": "FAQ: Monster Raid",
   "tone": "faq",
   "html": "One face always summons Monsters; the other summons only if there are none on the board. Flip it after resolving, like the Rune card.<br>A summoned Monster spawns adjacent to its Spawning Point (or as close as possible), in a square of the Party Leader’s choice. If you manifest a Rune that was already removed from the board, that round has no spawn.<br>At most <b>four</b> Monsters spawned this way at once. A fifth spawn is skipped and <b>all Heroes take 3 damage</b> instead (prevent each instance separately)."
  },
  {
   "title": "Special rule – Random Locked Doors",
   "html": "All Doors may be placed in any slot (they are all #00). All Doors are <b>Locked while there are three or more Monsters</b> on the board."
  },
  {
   "title": "Special outcome – No Time for Goodbyes",
   "tone": "danger",
   "html": "If this Adventure would end in failure (no Endgame Trigger found, defeated in battle, by corruption, or the last Rune drawn from the bag), do <b>not</b> restart: read “End of the Adventure – No Time for Goodbyes” (page 54) on the Ending tab. It skips Chapter 13 and leads to Interlude 03."
  },
  {
   "title": "Event trigger – Steadfast",
   "html": "When the Party Leader writes down the <b>“Certainty”</b> Status for the <b>third time</b> during this Adventure, read “Special Event – The Resentful Jailer” (page 54, on the Play tab). Certainty comes from #138, #144 (never the third one), #150 and #155."
  },
  {
   "title": "Interactions – Book of Interactions pages 27–30",
   "tone": "faq",
   "html": "The Adventure Book does not say where these Interaction tokens are placed: the First Setup has none, and the rooms behind the Doors are not shown. They are presumably placed by later Setups or Scenario cards. <b>Page 27</b> Morlokin the blacksmith (#134–#138), <b>page 28</b> the ranger and the apparition (#139–#145), <b>page 29</b> the priest and the paladin (#146–#150), <b>page 30</b> the Seer of Xereth (#151–#158). Each has an “Ask for help finding your Dearest One” option that gives “Certainty”."
  }
 ],
 "scenes": [
  {
   "id": "intro",
   "tab": "story",
   "title": "The Closure",
   "kicker": "Read aloud before setup",
   "paragraphs": [
    [
     {
      "who": "dearest",
      "text": "Wait!",
      "audio": "audio/ch12/intro_00_00_dearest_34bb789c43.mp3"
     },
     {
      "who": "narrator",
      "text": "A voice echoes through the hazy vastness that has already embraced you from all sides, making even the watery mirror vanish.",
      "audio": "audio/ch12/intro_00_01_narrator_0cd3e6a410.mp3"
     },
     {
      "who": "dearest",
      "text": "...I didn’t believe it could really be you, when I felt your presence for the first time. But then, dedicating my thoughts and feelings to you, I suddenly felt sure!",
      "audio": "audio/ch12/intro_00_02_dearest_11b2195f48.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "And that’s when you recognize the voice that reverberated, distorted: it is your Dearest One. Oh yes, it’s true, since they didn’t become one of the Ascended—a fatality that you still blame yourself for—this place is where they came. You were so intent on discovering the identity of the Undead King that, for an instant, you forgot that your coming here could afford you the privilege of a terrifying and incredible reunion.",
      "audio": "audio/ch12/intro_01_00_narrator_3708fbd370.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "How many people wouldn’t do everything they could to reunite themselves, even for a single, quick talk, with someone they’ve mourned? How many people have found themselves distracted, rehearsing the lines they would speak on this occasion? The voice calls to you, lost in the vastness, but you can’t answer.",
      "audio": "audio/ch12/intro_02_00_narrator_c162673768.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "You can’t tell if what you feel is such a great joy that it leaves you stunned; or if you are so ashamed and confused that the words fail to reach your tongue; yet you break out in cold sweat and you hesitate, standing like an old willow in a bleached field.",
      "audio": "audio/ch12/intro_03_00_narrator_a12fbcb13e.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "But wait, shouldn’t you go to your Dearest One, and ask them to forgive you for what you’ve done? Haven’t you spent sleepless nights wishing for that?",
      "audio": "audio/ch12/intro_04_00_narrator_692bf8da88.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "As if telling you what to do, the mists open up, revealing a new scene ahead. Your feet walk over a beautiful spring field that stretches out in all directions, offering several paths to you, and at the same time none.",
      "audio": "audio/ch12/intro_05_00_narrator_82779b35a9.mp3"
     }
    ],
    [
     {
      "who": "dearest",
      "text": "Come, follow my voice!",
      "audio": "audio/ch12/intro_06_00_dearest_f95fcc34dc.mp3"
     },
     {
      "who": "narrator",
      "text": "your Dearest One insists, while the opportunity seems to slip through your fingers. But you won’t let them get away!",
      "audio": "audio/ch12/intro_06_01_narrator_78a7cdf989.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Emerging from the mists, more and more of the relentless apparitions stand in your way, intending to share their bitternesses with you.",
      "audio": "audio/ch12/intro_07_00_narrator_daf77baed4.mp3"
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
      "audio": "audio/ch12/start_00_00_rules_ec8189a8f9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "When the Party Leader writes down the “Certainty” Status for the third time during this Adventure, read “Special Event – The Resentful Jailer” on page 54.",
      "audio": "audio/ch12/start_01_00_rules_965406c04c.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If this Adventure would end in failure (because the Party didn't find the Endgame Trigger, or was defeated in battle, by corruption, or by drawing the last Rune from the bag), instead of restarting the Adventure, read “End of the Adventure – No Time for Goodbyes” on page 54.",
      "audio": "audio/ch12/start_02_00_rules_f37554173f.mp3"
     }
    ]
   ],
   "choices": [
    "jailer",
    "end-goodbyes"
   ],
   "choiceNote": "The Resentful Jailer: third “Certainty”. No Time for Goodbyes: instead of failing."
  },
  {
   "id": "jailer",
   "tab": "play",
   "title": "Special Event – The Resentful Jailer",
   "kicker": "When the Party Leader writes down “Certainty” for the third time",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Then, for the third time, the dwellers of this Realm show you the path you always knew how to walk, but something seemed to want to stop you from doing it. Or maybe you were the one holding yourself back? Forever ashamed of the gesture you were forced to make: taking the life of someone you loved.",
      "audio": "audio/ch12/jailer_00_00_narrator_3359873498.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Answering your thoughts or fears, there is the ghost of your Dearest One, waiting among the woods in an everlasting twilight. The scene you last remember from before it all happened. No privilege is more envied in this place than the opportunity to untie a knot of the past, the pain that lacerates the soul of those who live forever.",
      "audio": "audio/ch12/jailer_01_00_narrator_20fe80066f.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Corroded with envy, a last apparition so terrifying that the mere presence of it startles all the others, sprouts as if it had emerged from the ground and engulfs your Dearest One's soul, holding it between its plates. The last jailer you would face in this place that is called home by many, but is more like a prison...",
      "audio": "audio/ch12/jailer_02_00_narrator_5bb3a7e54f.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Remove all other Monster from the board and replace the Event token in the First Setup with a Shadow Knight miniature. It is a Torment of Grief Commander Scenario Monster with CP 4+Players (draw the appropriate number of Commander Attack cards as normal). Then, remove from the board any Doors that weren't already opened.",
      "audio": "audio/ch12/jailer_03_00_rules_97238076ea.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "When this Monster is defeated, read “End of the Adventure – An Unexpected Reunion”.",
      "audio": "audio/ch12/jailer_04_00_rules_6d70038205.mp3"
     }
    ]
   ],
   "choices": [
    "end-reunion"
   ],
   "choiceNote": "When the Torment of Grief is defeated"
  },
  {
   "id": "end-reunion",
   "tab": "ending",
   "title": "End of the Adventure – An Unexpected Reunion",
   "kicker": "Read when the Torment of Grief is defeated",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "So, the time has come. There is nothing that can stop you now, but you could swear you have an anchor tied to your feet.",
      "audio": "audio/ch12/end-reunion_00_00_narrator_4edfcebc87.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Though you have had experiences as intense as the frisson of escaping death by a thread, nothing has left you so shaken as the imminent reunion with your Dearest One. You are breathless, restless, and your legs wobble, as if you were a youngster about to kiss for the first time.",
      "audio": "audio/ch12/end-reunion_01_00_narrator_d895a3ecf2.mp3"
     }
    ],
    [
     {
      "who": "dearest",
      "text": "So, we meet again, my darling...",
      "audio": "audio/ch12/end-reunion_02_00_dearest_d91c29632d.mp3"
     },
     {
      "who": "narrator",
      "text": "greets the voice you thought was silenced forever. Their face, full of life once again, the same way you remember from the better part of your time together.",
      "audio": "audio/ch12/end-reunion_02_01_narrator_f4592463bd.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "The mists swirl, as if forming a storm around you. However, it’s not the hissing winds that are passing through you: but a whirlwind of scenes, moments, and memories... For a moment, it’s as if they had made a play with all that is inside your heart.",
      "audio": "audio/ch12/end-reunion_03_00_narrator_75faf17bc7.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Overwhelmed by this moment, you fall to your knees and beg for forgiveness as you’ve already rehearsed dozens of times...",
      "audio": "audio/ch12/end-reunion_04_00_narrator_606911a5f8.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If the Party Leader has the “Curiosity” Status on their Campaign Log three times, they must erase them all and write down the “Storyteller” Outcome in their place. Otherwise, if they have it just two or fewer times, they must erase them all and nothing special happens. Then, remove any Companions from the board. They are no longer following the Heroes.",
      "audio": "audio/ch12/end-reunion_05_00_rules_6db1ffd17e.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Adventure ends here. You may now proceed to the Camp Phase and read “After the Adventure – the Atonement” on page 55.",
      "audio": "audio/ch12/end-reunion_06_00_rules_2ed1d908b9.mp3"
     }
    ]
   ],
   "choices": [
    "atonement"
   ],
   "choiceNote": "There is no Camp Phase yet (see the note in the Atonement) – read on."
  },
  {
   "id": "atonement",
   "tab": "ending",
   "title": "After the Adventure – The Atonement",
   "kicker": "After “An Unexpected Reunion” – ends with the dilemma that decides what comes next",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "The sands of time flow away, as you drift along and the mists surround you, but you are too involved right now to worry about outrunning it.",
      "audio": "audio/ch12/atonement_00_00_narrator_910fa9367e.mp3"
     }
    ],
    [
     {
      "who": "dearest",
      "text": "...I was in prison. I couldn’t move, speak, or feel anything. All I could do was watch through my own eyes what this thing that kidnapped me did with my body as if it was always theirs,",
      "audio": "audio/ch12/atonement_01_00_dearest_fcb0608fd1.mp3"
     },
     {
      "who": "narrator",
      "text": "your Dearest One tells you about the terrible fate of becoming a Varatash, something that even Tharmagar does not fully comprehend.",
      "audio": "audio/ch12/atonement_01_01_narrator_72b3db5bd8.mp3"
     },
     {
      "who": "dearest",
      "text": "I didn’t feel hungry, I didn’t get tired, and I didn’t need to sleep. All I did was utter the spells to awaken the Seeds of Darkness at the cost of the other victims’ souls... It was a torture. One from which you set me free, by destroying my body,",
      "audio": "audio/ch12/atonement_01_02_dearest_e4f097bef0.mp3"
     },
     {
      "who": "narrator",
      "text": "they finish, raising your chin to look you in the eyes for what they would say next.",
      "audio": "audio/ch12/atonement_01_03_narrator_277af39828.mp3"
     }
    ],
    [
     {
      "who": "dearest",
      "text": "So... You shouldn’t ask my forgiveness, my darling. Instead, I’m eternally grateful to you for what you’ve done...",
      "audio": "audio/ch12/atonement_02_00_dearest_344943a8bd.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "And just like that, through a sentence that crowned the speech you dreamed of hearing, you felt your wound begin to close itself.",
      "audio": "audio/ch12/atonement_03_00_narrator_872c5ce84b.mp3"
     }
    ],
    [
     {
      "who": "dearest",
      "text": "That is not everything,",
      "audio": "audio/ch12/atonement_04_00_dearest_0b0d861585.mp3"
     },
     {
      "who": "narrator",
      "text": "your Dearest One resumes, wiping the tears from your face, shed without any shyness.",
      "audio": "audio/ch12/atonement_04_01_narrator_04540d7270.mp3"
     },
     {
      "who": "dearest",
      "text": "If you had hesitated, I would have been lost forever. The Varatash feed on the Anima, which, defined in simple words, is our lifeforce, our soul... This is what you see of me, now.",
      "audio": "audio/ch12/atonement_04_02_dearest_29752d8918.mp3"
     },
     {
      "who": "narrator",
      "text": "Was that what enabled one to conquer the promised eternal life, to rest in this place as an Ascended One? you wonder.",
      "audio": "audio/ch12/atonement_04_03_narrator_825ac86b83.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Nevertheless, a thought hits you like a lightning bolt: your Dearest One is not one of the Ascended. Actually, no one in this place is...",
      "audio": "audio/ch12/atonement_05_00_narrator_083c3a5700.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "What the hell was this Ascension, after all?",
      "audio": "audio/ch12/atonement_06_00_narrator_cc127d1211.mp3"
     }
    ],
    [
     {
      "who": "dearest",
      "text": "Oh, that is something else, entirely... But that’s not for me to say. After all, our time is fading and anything that is half-said would be worse than no explanation at all,",
      "audio": "audio/ch12/atonement_07_00_dearest_02a8c788c6.mp3"
     },
     {
      "who": "narrator",
      "text": "they say, as if they heard your anguished thoughts.",
      "audio": "audio/ch12/atonement_07_01_narrator_a12cc7d0ad.mp3"
     },
     {
      "who": "dearest",
      "text": "However, you are young; and just as you struggled to find me, you are also able to extend your stay here a little longer. But you need to make up your mind soon, because we need to leave. You must hear this truth from whom it belongs.",
      "audio": "audio/ch12/atonement_07_02_dearest_a16213f5af.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "And once again, you are facing a fatal moment: you could either seek the truth about Ascension, or be satisfied with your journey here. Whatever was your fate, you had to make up your mind that very moment...",
      "audio": "audio/ch12/atonement_08_00_narrator_70170cbbac.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If any Hero has the “Adamant” or the “Sowing Winds” Outcomes noted on their Campaign Log, that Hero may choose to erase any of them. Then, any Hero that has the “A Hideous Act” or the “Guardian's Curse” Outcomes noted on their Campaign Log, may also choose to erase those.",
      "audio": "audio/ch12/atonement_09_00_rules_4099154821.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Finally, you face a dilemma: As a group, you and your partners must choose whether to end your journey through the Spiritual Realm now, or follow your Dearest One’s advice and seek answers about Ascension. In case of a split decision, the Party Leader has the power to decide which of the tied choices will be taken. Please note that this adventure has not lead to the Camp Phase yet, which will happen only after “Interlude 03 – The Hand of Fate”.",
      "audio": "audio/ch12/atonement_10_00_rules_22fc209292.mp3"
     }
    ]
   ],
   "choices": [
    "branch-awaken",
    "branch-ascension"
   ],
   "choiceNote": "Choose as a group; a tie is decided by the Party Leader. Awaken → Interlude 03 (page 60). Pursue the truth → Chapter 13 (page 56)."
  },
  {
   "id": "branch-awaken",
   "tab": "ending",
   "title": "Awaken from this Realmshift",
   "kicker": "Dilemma choice 1 · next: Interlude 03 (page 60), skipping Chapter 13",
   "paragraphs": [
    [
     {
      "who": "rules",
      "text": "You may awaken from this Realmshift. If you do, take the Bond of Superation card from the Adventure deck. Proceed straight to “Interlude 03 – The Hand of Fate” on page 60, skipping “Chapter 13 – The Ugly Truth”. At the end of that interlude, you will find instructions for completing the Realmshift. Do not forget to read and apply them.",
      "audio": "audio/ch12/branch-awaken_00_00_rules_28e9f6a511.mp3"
     }
    ]
   ]
  },
  {
   "id": "branch-ascension",
   "tab": "ending",
   "title": "Pursue the truth about the Ascension",
   "kicker": "Dilemma choice 2 · next: Chapter 13 – The Ugly Truth (page 56), no Camp Phase in between",
   "paragraphs": [
    [
     {
      "who": "rules",
      "text": "Alternatively, you may pursue the truth about the Ascension. If you do, you do not receive any reward for this Chapter right now but instead proceed directly to “Chapter 13 – The Ugly Truth”. Consider this Adventure (the twelfth) a Sequential Chapter and thus there will be no Camp Phase between this Adventure and the next one:",
      "audio": "audio/ch12/branch-ascension_00_00_rules_5df97bf224.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The procedures for ending this game session and for going forward to the next one will be a little different from normal. Now, every Hero must carefully, in order, complete the following instructions:",
      "audio": "audio/ch12/branch-ascension_01_00_rules_49df4cbf74.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "First, take the appropriate reward for this adventure’s conclusion, as described below.",
      "audio": "audio/ch12/branch-ascension_02_00_rules_0eadaea9a1.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Next, take a Free Recall Action and recover all your Health. Then, remove all Conditions affecting the Heroes, but retain any Resource Tokens you have. Finally, pets are dismissed between the two adventures, while Companions are kept.",
      "audio": "audio/ch12/branch-ascension_03_00_rules_dd859c6979.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If you aren’t ending the game session right now, keep your Hero Board and the Initiative Track as they are now, with the only exception of adjusting the Rune Card so face “A” is up (if it isn’t already). Finally, you can undo all Setups from the board, and carry on to the next adventure, starting turns normally from the first card placed on the Initiative Track.",
      "audio": "audio/ch12/branch-ascension_04_00_rules_72992e30e9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Otherwise, if you’re ending the game session right now, note in the Campaign Log the quantity of Curse Cubes and Trauma Cubes that you have. At the start of the next adventure, you will redistribute them to your board again (you don’t need to place them exactly in the same skills where they are now).",
      "audio": "audio/ch12/branch-ascension_05_00_rules_b9be5bab29.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Finally, do the same with the Runes that are on the Initiative Track: note their quantity and, at the start of the next adventure, draw the same number of Runes from the bag and place them on the Track, but don’t place any Darkness tiles on the board. Also, the quantity of Runes of each color doesn’t need to follow the same set-up as at the end of this Adventure (it can be random).",
      "audio": "audio/ch12/branch-ascension_06_00_rules_5a1f51889d.mp3"
     }
    ]
   ]
  },
  {
   "id": "end-goodbyes",
   "tab": "ending",
   "title": "End of the Adventure – No Time for Goodbyes",
   "kicker": "Read instead of failing · next: Interlude 03 (page 60), skipping Chapter 13",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Through untying mysterious cloudy nodes, meeting peculiar souls in incredible places, and incessantly fighting apparitions that disdained your presence, you carve your way through this place, but everything must come to an end.",
      "audio": "audio/ch12/end-goodbyes_00_00_narrator_997997c265.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "You fought bravely, but the mists overcame you, and in a raining embrace they take your spirit away, fading your sight to the black jet of a deep slumber. For a moment, for a brief moment when your thoughts were still yours and were coherent, you imagined that it would be the end of you, that your soul would be lost in this place the same way that were those you met here.",
      "audio": "audio/ch12/end-goodbyes_01_00_narrator_4ab4c67be2.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Could it be that this way you would be able to find your Dearest One? Was this the final ordeal the mists kept for you? Almost lose yourself to find what you wanted? You thought for the last time, without knowing exactly how would you feel about it.",
      "audio": "audio/ch12/end-goodbyes_02_00_narrator_83e5c2daff.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Maybe it was for the best and you weren't ready for this encounter.",
      "audio": "audio/ch12/end-goodbyes_03_00_narrator_7ddc0620e8.mp3"
     }
    ],
    [
     {
      "who": "narrator",
      "text": "Maybe you won’t ever be. Regardless, you learned what you came here for, and all else is just story...",
      "audio": "audio/ch12/end-goodbyes_04_00_narrator_a2beefda99.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Adventure ends here and the Party Leader take the Bracers of Endurance card from the Adventure deck. Then, proceed to “Interlude 03 – The Hand of Fate” on page 60, skipping “Chapter 13 - The Ugly Truth”. At the end of that interlude you will find instructions for completing the Realmshift. Do not forget to read and apply them.",
      "audio": "audio/ch12/end-goodbyes_05_00_rules_4d715cd1c9.mp3"
     }
    ]
   ]
  },
  {
   "id": "i134",
   "tab": "interaction",
   "title": "#134: Ask him to show you a blade",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Preferring melee combat with a simple, reliable, and deadly weapon, you ask Morlokin, the blacksmith, to show you a blade. With a smile stamped on his face, he gives you a piece very different from any you’ve ever seen...",
      "audio": "audio/ch12/i134_00_00_narrator_7c73d3cd24.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Take the Exquisite Dreamblade card from the Adventure deck.",
      "audio": "audio/ch12/i134_01_00_rules_71776dacfa.mp3"
     }
    ]
   ]
  },
  {
   "id": "i135",
   "tab": "interaction",
   "title": "#135: Ask him to show you some armor",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Curious about the different types of materials that Morlokin can forge in this place, you ask him to show you some armor. With a smile stamped on his face, he gives you a piece very different from any you’ve ever seen...",
      "audio": "audio/ch12/i135_00_00_narrator_11dfed25da.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Take the Dreamweave Plate card from the Adventure deck.",
      "audio": "audio/ch12/i135_01_00_rules_b5bec36a80.mp3"
     }
    ]
   ]
  },
  {
   "id": "i136",
   "tab": "interaction",
   "title": "#136: Ask him to show you a buckler",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Thinking about something that could be versatile, you ask Morlokin to show you a buckler, which can be useful for both protecting yourself and attacking; or be adorned with an arcane symbol. With a smile stamped on his face, he gives you a piece very different from any you’ve ever seen...",
      "audio": "audio/ch12/i136_00_00_narrator_0be62d639c.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Take the Dreamcrafted Buckler card from the Adventure deck.",
      "audio": "audio/ch12/i136_01_00_rules_787043f680.mp3"
     }
    ]
   ]
  },
  {
   "id": "i137",
   "tab": "interaction",
   "title": "#137: Ask the blacksmith about himself",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Convinced by the blacksmith’s advertising of himself, you ask about his story.",
      "audio": "audio/ch12/i137_00_00_narrator_df34ede26c.mp3"
     },
     {
      "who": "morlokin",
      "text": "Born on the Golden Steppes, I was raised among crucibles, furnaces, and skewers; being taken in by Aral’Hezec to be his disciple as a reward for my beautiful works. Over a decade of learning, I became the first human to pioneer runechanting, forging pieces so incredible that they were kept in my master’s hoard…",
      "audio": "audio/ch12/i137_00_01_morlokin_35340f50cc.mp3"
     },
     {
      "who": "narrator",
      "text": "Morlokin responds with the glow in his eyes of someone who fondly remembers the past.",
      "audio": "audio/ch12/i137_00_02_narrator_d489fca5d3.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2 and the Party Leader writes down the “Curiosity” Status on their Campaign log.",
      "audio": "audio/ch12/i137_01_00_rules_b907c2f9b6.mp3"
     }
    ]
   ]
  },
  {
   "id": "i138",
   "tab": "interaction",
   "title": "#138: Ask for help finding your Dearest One",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Determined to reach your Dearest One, you ask the blacksmith if he can help you find a way to them.",
      "audio": "audio/ch12/i138_00_00_narrator_127b472fe7.mp3"
     },
     {
      "who": "morlokin",
      "text": "Are you lost?",
      "audio": "audio/ch12/i138_00_01_morlokin_394a0c3087.mp3"
     },
     {
      "who": "narrator",
      "text": "Morlokin is genuinely startled.",
      "audio": "audio/ch12/i138_00_02_narrator_22ed3f48ac.mp3"
     },
     {
      "who": "morlokin",
      "text": "It’s been a while since I ran into anyone lost around here, but don’t worry. If you really want to, a passage will open for you,",
      "audio": "audio/ch12/i138_00_03_morlokin_88a76c0240.mp3"
     },
     {
      "who": "narrator",
      "text": "he explains, always with a smile on his face.",
      "audio": "audio/ch12/i138_00_04_narrator_1213a0b931.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2 and the Party Leader writes down the “Certainty” Status on their Campaign Log.",
      "audio": "audio/ch12/i138_01_00_rules_2e937ed001.mp3"
     }
    ]
   ],
   "choices": [
    "jailer"
   ],
   "choiceNote": "If this is the Party Leader’s third “Certainty”"
  },
  {
   "id": "i139",
   "tab": "interaction",
   "title": "#139: Ask him to help you fight the apparitions",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Believing that you are at a disadvantage, you ask him to help you defeat the apparitions.",
      "audio": "audio/ch12/i139_00_00_narrator_97f50fe8f5.mp3"
     },
     {
      "who": "keinz",
      "text": "Help you!?",
      "audio": "audio/ch12/i139_00_01_keinz_bc48defe69.mp3"
     },
     {
      "who": "narrator",
      "text": "the ranger responds angrily.",
      "audio": "audio/ch12/i139_00_02_narrator_dcffb14273.mp3"
     },
     {
      "who": "keinz",
      "text": "Can’t you see that I’m barely holding up? I’m the one who needs help!",
      "audio": "audio/ch12/i139_00_03_keinz_108564b262.mp3"
     },
     {
      "who": "narrator",
      "text": "he snarls, writhing in pain and grunting from the extraordinary effort of fighting his nemesis...",
      "audio": "audio/ch12/i139_00_04_narrator_ea9a6a89cd.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2 and if any Hero has the “Apathetic” Status on their Campaign Log, read Interaction #145. Otherwise, if no Hero has it, write down the “Apathetic” Status on your Campaign Log.",
      "audio": "audio/ch12/i139_01_00_rules_b4553b32a9.mp3"
     }
    ]
   ],
   "choices": [
    "i145"
   ],
   "choiceNote": "Only if a Hero already has the “Apathetic” Status"
  },
  {
   "id": "i140",
   "tab": "interaction",
   "title": "#140: Try to exorcise the apparition assaulting him",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Impressed by the skirmish, you take the side of the ranger and decide to help him in this challenge...",
      "audio": "audio/ch12/i140_00_00_narrator_104cb820ce.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Make a Wisdom (blue) Skill Challenge of Difficulty 15. Each Wisdom cube you have gives you a +2 bonus to your roll. If you follow the Path of Devotion or if any Hero has the “Merciful” Status on their Campaign Log, this Challenge is successful without the need to roll.",
      "audio": "audio/ch12/i140_01_00_rules_e13e9ff0bd.mp3"
     }
    ]
   ],
   "choices": [
    "i140-fail",
    "i140-success"
   ],
   "choiceNote": "Roll the Skill Challenge, then read the matching result."
  },
  {
   "id": "i140-fail",
   "tab": "interaction",
   "title": "#140: Failure",
   "kicker": "Try to exorcise the apparition – Skill Challenge failed",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Hurriedly reciting a sermon that is difficult to reproduce, you get tangled up in the diction of the words and your spell is not compelling enough to untie the knot that binds the spirit to its victim.",
      "audio": "audio/ch12/i140-fail_00_00_narrator_d26753031b.mp3"
     },
     {
      "who": "apparition",
      "text": "You can’t beat me, Keinz! You belong to me and you know it!",
      "audio": "audio/ch12/i140-fail_00_01_apparition_559f07ca5a.mp3"
     },
     {
      "who": "narrator",
      "text": "the enraged soul howls as it invades the man’s body, transforming him into something that is no longer either: but an amorphous combination of both...",
      "audio": "audio/ch12/i140-fail_00_02_narrator_0a25e6ef76.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Replace this Interaction Token with a Shadow Vampire miniature. It’s now a Murderous Apparition with two additional details: It gains 5 Extra Health and draws one Commander Attack card per Hero. These cards are attached to this Apparition and treat it as a Commander for all purposes.",
      "audio": "audio/ch12/i140-fail_01_00_rules_fb6ee9f85f.mp3"
     }
    ]
   ]
  },
  {
   "id": "i140-success",
   "tab": "interaction",
   "title": "#140: Success",
   "kicker": "Try to exorcise the apparition – Skill Challenge succeeded",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Even though the exorcism is a difficult sermon to recite, you reproduce it with agility and firmness, casting a powerful spell. Amidst screams of agony, the evil spirit contracts into itself and evaporates into black smoke, freeing its victim from its grasp.",
      "audio": "audio/ch12/i140-success_00_00_narrator_4822f2f7ac.mp3"
     },
     {
      "who": "keinz",
      "text": "I can’t believe it... I’m free!",
      "audio": "audio/ch12/i140-success_00_01_keinz_6b95e229c3.mp3"
     },
     {
      "who": "narrator",
      "text": "the ranger roars with joy.",
      "audio": "audio/ch12/i140-success_00_02_narrator_9c1e658032.mp3"
     },
     {
      "who": "keinz",
      "text": "I have no words to express my gratitude to you, wanderer, but now that you’ve saved my soul, my bow is at your disposal!",
      "audio": "audio/ch12/i140-success_00_03_keinz_33ceb4368c.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Take the Ronald Keinz Companion card from the Adventure deck and replace this Interaction Token with an NPC Token to represent him.",
      "audio": "audio/ch12/i140-success_01_00_rules_5e9b38950d.mp3"
     }
    ]
   ]
  },
  {
   "id": "i141",
   "tab": "interaction",
   "title": "#141: Strike a mercy blow upon him",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Realizing that the ranger is suffering in the dispute; and having already witnessed what happens to the bodies of those who are taken by evil spirits, you act with firmness and mercy, bringing an end to the man’s agony.",
      "audio": "audio/ch12/i141_00_00_narrator_f1b41454a7.mp3"
     },
     {
      "who": "apparition",
      "text": "No! What did you do! You took him from me! He was mine, mine!",
      "audio": "audio/ch12/i141_00_01_apparition_7f9190f12a.mp3"
     },
     {
      "who": "narrator",
      "text": "the apparition roars at you in indignation, as its form evaporates into a cloud of black smoke. In the end, all that is left is the bow the ranger carried, the spoils of your difficult decision.",
      "audio": "audio/ch12/i141_00_02_narrator_b5a6a96c0d.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Take the Dreampiercer Bow card from the Adventure deck. Then, remove this Interaction Token. If this was the first Interaction with this token, you also gain FOCUS 2.",
      "audio": "audio/ch12/i141_01_00_rules_f3ea0a8906.mp3"
     }
    ]
   ]
  },
  {
   "id": "i142",
   "tab": "interaction",
   "title": "#142: Ask what in the hells is happening here",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Confused, you ask the ranger what is going on.",
      "audio": "audio/ch12/i142_00_00_narrator_dc8aa21a90.mp3"
     },
     {
      "who": "keinz",
      "text": "What does it LOOK like is going on?",
      "audio": "audio/ch12/i142_00_01_keinz_9c676f3280.mp3"
     },
     {
      "who": "narrator",
      "text": "he answers you, irritated.",
      "audio": "audio/ch12/i142_00_02_narrator_2e383b5d8b.mp3"
     },
     {
      "who": "keinz",
      "text": "In life, I did something or another I shouldn’t have, to survive... Now, the forces that helped me back then have come to take their toll. Please help me save my soul! I might have made some mistakes, but I never took anyone’s soul!",
      "audio": "audio/ch12/i142_00_03_keinz_947828734e.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2 and write down the “Merciful” Status on your Campaign Log (Statuses are removed during the next Camp Phase). Then, the Party Leader writes down the “Curiosity” Status on their Campaign Log.",
      "audio": "audio/ch12/i142_01_00_rules_3ce0ec8ac1.mp3"
     }
    ]
   ]
  },
  {
   "id": "i143",
   "tab": "interaction",
   "title": "#143: Ask for anything he can give you",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Noticing the beautiful bow he carries, you ask the man if he has anything he could spare to help you.",
      "audio": "audio/ch12/i143_00_00_narrator_3b127c4947.mp3"
     },
     {
      "who": "keinz",
      "text": "You see my despair and yet, you came to ask me for trinkets? This is unbelievable!",
      "audio": "audio/ch12/i143_00_01_keinz_395dd1c7b1.mp3"
     },
     {
      "who": "narrator",
      "text": "breathing heavily from his struggle, the man makes an effort to answer you.",
      "audio": "audio/ch12/i143_00_02_narrator_84cc1f39cc.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2, and if any Hero has the “Apathetic” Status on their Campaign Log, read Interaction #145. Otherwise, if no Hero has it, write down the “Apathetic” Status on your Campaign Log.",
      "audio": "audio/ch12/i143_01_00_rules_bc726b64b9.mp3"
     }
    ]
   ],
   "choices": [
    "i145"
   ],
   "choiceNote": "Only if a Hero already has the “Apathetic” Status"
  },
  {
   "id": "i144",
   "tab": "interaction",
   "title": "#144: Ask for help finding your Dearest One",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Figuring that the ranger could lose his mind at any moment, you ask him the question that matters most to you.",
      "audio": "audio/ch12/i144_00_00_narrator_ddc03b9fdc.mp3"
     },
     {
      "who": "keinz",
      "text": "Really? That is all you care about? You see a man in distress and you can only think of how he can help you, instead of how you could help him?",
      "audio": "audio/ch12/i144_00_01_keinz_4ddd631e97.mp3"
     },
     {
      "who": "narrator",
      "text": "the man answers, frustrated.",
      "audio": "audio/ch12/i144_00_02_narrator_ffb3f849e8.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If the Party Leader has up to one “Certainty” Status on their Campaign Log, they write down the “Certainty” Status on their Campaign Log. If they have two of them, they do not write it for the third time.",
      "audio": "audio/ch12/i144_01_00_rules_5f9f92e37c.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Then, you gain FOCUS 2 and if any Hero has the “Apathetic” Status on their Campaign Log, read Interaction #145. Otherwise, if no Hero has it, write down the “Apathetic” Status on your Campaign Log.",
      "audio": "audio/ch12/i144_02_00_rules_f136f1f28d.mp3"
     }
    ]
   ],
   "choices": [
    "i145"
   ],
   "choiceNote": "Only if a Hero already has the “Apathetic” Status"
  },
  {
   "id": "i145",
   "tab": "interaction",
   "title": "#145: The apparition overcomes the man’s willpower",
   "kicker": "From #139, #143 or #144, if a Hero already has “Apathetic”",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Strengthened by the infuriation of its host—and through your harassment—the apparition gains the upper hand in the struggle.",
      "audio": "audio/ch12/i145_00_00_narrator_1f20f30922.mp3"
     },
     {
      "who": "apparition",
      "text": "You can’t beat me, Keinz! You belong to me, and you know it!",
      "audio": "audio/ch12/i145_00_01_apparition_ec802b8d1a.mp3"
     },
     {
      "who": "narrator",
      "text": "the enraged soul howls as it invades the man’s body, transforming him into something that is no longer either: but an amorphous combination of both...",
      "audio": "audio/ch12/i145_00_02_narrator_0a25e6ef76.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Replace this Interaction Token with a Shadow Vampire miniature. It is now a Murderous Apparition.",
      "audio": "audio/ch12/i145_01_00_rules_b4c0136dd0.mp3"
     }
    ]
   ]
  },
  {
   "id": "i146",
   "tab": "interaction",
   "title": "#146: Request of the priest a blessing for yourself",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Realizing that these people were deep into their tasks, you engage in the role play and ask the priest to bless you.",
      "audio": "audio/ch12/i146_00_00_narrator_af9d87e707.mp3"
     },
     {
      "who": "priest",
      "text": "May our Princess Narang’Erel, the ‘Setting Sun’, strengthen your resolve to face the Varatash, ‘Those who cannot be’.",
      "audio": "audio/ch12/i146_00_01_priest_69d24dd1b3.mp3"
     },
     {
      "who": "narrator",
      "text": "He accepts your request, evoking some unknown names, as is the custom of souls around here...",
      "audio": "audio/ch12/i146_00_02_narrator_1a4db119f9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain CLEANSE 3. If you remove only 2 or fewer Curse Cubes in this way, you also gain HEAL 3. If you are healed only 2 or less Health in this way, you also gain FOCUS 2.",
      "audio": "audio/ch12/i146_01_00_rules_166087711c.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Then, this Interaction becomes unavailable to you, as normal, but other Heroes may choose it again if there are any charges left on the Interaction Token.",
      "audio": "audio/ch12/i146_02_00_rules_f758c5e407.mp3"
     }
    ]
   ]
  },
  {
   "id": "i147",
   "tab": "interaction",
   "title": "#147: Ask if either of the two of them can give you anything",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Both the priest and paladin are very well equipped, making you wonder if they could afford to lend something to you.",
      "audio": "audio/ch12/i147_00_00_narrator_5ffb68681b.mp3"
     },
     {
      "who": "priest",
      "text": "You seem to be distressed and in need, my fellow,",
      "audio": "audio/ch12/i147_00_01_priest_a1bb4e199b.mp3"
     },
     {
      "who": "narrator",
      "text": "the priest responds, removing the medallion he used to channel his prayers upon hearing your request.",
      "audio": "audio/ch12/i147_00_02_narrator_f9c5294ce3.mp3"
     },
     {
      "who": "priest",
      "text": "I hope this will serve you as well as it served us.",
      "audio": "audio/ch12/i147_00_03_priest_5d5517264d.mp3"
     },
     {
      "who": "narrator",
      "text": "Then, he hands you the jewelry. For these men, gold is worthless in the face of someone’s need.",
      "audio": "audio/ch12/i147_00_04_narrator_4d81673243.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Take the Badge of the West Wind card from the Adventure deck.",
      "audio": "audio/ch12/i147_01_00_rules_46dfb461e8.mp3"
     }
    ]
   ]
  },
  {
   "id": "i148",
   "tab": "interaction",
   "title": "#148: Ask what’s happening here",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Impressed, you ask what is going on here.",
      "audio": "audio/ch12/i148_00_00_narrator_029f630dae.mp3"
     },
     {
      "who": "priest",
      "text": "The Monastery of the Shadow, one of Gil Garoth’s Sanctuaries, houses those sick from fighting the Varatash. We, the Order of the West Wind, take care of these warriors; so that they may return to battle as soon as possible,",
      "audio": "audio/ch12/i148_00_01_priest_cecceb0126.mp3"
     },
     {
      "who": "narrator",
      "text": "the priest answers you, without deviating from his tasks. The dedication of these people is inspiring.",
      "audio": "audio/ch12/i148_00_02_narrator_6e2e392e86.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2 and the Party Leader writes down the “Curiosity” Status on their Campaign Log (Statuses are removed during the next Camp Phase).",
      "audio": "audio/ch12/i148_01_00_rules_08ea80a1ef.mp3"
     }
    ]
   ]
  },
  {
   "id": "i149",
   "tab": "interaction",
   "title": "#149: Ask them to help you face the apparitions",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Inspired by the appearance of brave combatants that the priest and the paladin seem to be, you ask them to help you in the fight against the apparitions.",
      "audio": "audio/ch12/i149_00_00_narrator_21d98a568c.mp3"
     },
     {
      "who": "priest",
      "text": "We are already fighting our own battle, my friend,",
      "audio": "audio/ch12/i149_00_01_priest_e6eccf6048.mp3"
     },
     {
      "who": "narrator",
      "text": "the priest answers.",
      "audio": "audio/ch12/i149_00_02_narrator_f0cc694f33.mp3"
     },
     {
      "who": "priest",
      "text": "Every life we save, we weaken the Varatash. Our battlefield is under this vaulted roof. However, we have plenty of potions around here, and maybe those could be of some use to you,",
      "audio": "audio/ch12/i149_00_03_priest_ae96f6c93d.mp3"
     },
     {
      "who": "narrator",
      "text": "he explains, handing you two vials from his bag.",
      "audio": "audio/ch12/i149_00_04_narrator_6a3c410177.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Draw cards from the Chest deck until you draw two cards with the Potion subtype. Keep those cards and shuffle all the other cards that were drawn this way back into the deck. In addition, you may use any Consumable Items you have immediately, instead of discarding them to make space.",
      "audio": "audio/ch12/i149_01_00_rules_d43c62c593.mp3"
     }
    ]
   ]
  },
  {
   "id": "i150",
   "tab": "interaction",
   "title": "#150: Ask for help finding your Dearest One",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Believing that these people, versed in the ways of the Doctrine, might know the Spiritual Realm better, you ask them to help you find your Dearest One.",
      "audio": "audio/ch12/i150_00_00_narrator_ed2a13134e.mp3"
     },
     {
      "who": "priest",
      "text": "In the land of the mists, no one who wanders is lost, my fellow. Go forward, for what you seek will be revealed to you, when the time is right…",
      "audio": "audio/ch12/i150_00_01_priest_21426f8b9d.mp3"
     },
     {
      "who": "narrator",
      "text": "the priest answers, cryptic as everyone you meet here.",
      "audio": "audio/ch12/i150_00_02_narrator_9c5643f2c5.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2 and the Party Leader writes down the “Certainty” Status on their Campaign Log (Statuses are removed during the next Camp Phase).",
      "audio": "audio/ch12/i150_01_00_rules_38644f98f1.mp3"
     }
    ]
   ],
   "choices": [
    "jailer"
   ],
   "choiceNote": "If this is the Party Leader’s third “Certainty”"
  },
  {
   "id": "i151",
   "tab": "interaction",
   "title": "#151: Help the man look for what he lost",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Moved by the man’s despair, lost in his own mess, you offer to help him.",
      "audio": "audio/ch12/i151_00_00_narrator_b74ef38e47.mp3"
     },
     {
      "who": "seer",
      "text": "I look for Mothka, my cicada companion. She likes hiding in my stuff, always when I need her most!",
      "audio": "audio/ch12/i151_00_01_seer_9f8d2b586f.mp3"
     },
     {
      "who": "narrator",
      "text": "he explains what he lost, leaving you even more confused by it all.",
      "audio": "audio/ch12/i151_00_02_narrator_660b24823d.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Make a Wisdom (blue) Skill Challenge of Difficulty 13. Each Wisdom cube you have gives you a +2 bonus to your roll. If you follow the Path of Cunning, this Challenge is successful without the need to roll.",
      "audio": "audio/ch12/i151_01_00_rules_4b64d0795c.mp3"
     }
    ]
   ],
   "choices": [
    "i151-fail",
    "i151-success"
   ],
   "choiceNote": "Roll the Skill Challenge, then read the matching result."
  },
  {
   "id": "i151-fail",
   "tab": "interaction",
   "title": "#151: Failure",
   "kicker": "Help the man look for what he lost – Skill Challenge failed",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "You rummage through the piles of papers, fabrics, and tools of all kinds. But the mess is such that you can’t find any sign of a cicada; If it really is an insect you are looking for.",
      "audio": "audio/ch12/i151-fail_00_00_narrator_0a4f233542.mp3"
     },
     {
      "who": "seer",
      "text": "It’s okay! Sooner or later, she’ll appear. She is always like this, I just have to search for a while,",
      "audio": "audio/ch12/i151-fail_00_01_seer_cd66a247a9.mp3"
     },
     {
      "who": "narrator",
      "text": "the seer thanks you for the help, concentrating on his task.",
      "audio": "audio/ch12/i151-fail_00_02_narrator_8c8349e908.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2.",
      "audio": "audio/ch12/i151-fail_01_00_rules_d89f54f998.mp3"
     }
    ]
   ]
  },
  {
   "id": "i151-success",
   "tab": "interaction",
   "title": "#151: Success",
   "kicker": "Help the man look for what he lost – Skill Challenge succeeded",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "You rummage through the piles of papers, fabrics, and tools of all kinds; and despite the huge mess, you find the lost insect.",
      "audio": "audio/ch12/i151-success_00_00_narrator_f071a611b3.mp3"
     },
     {
      "who": "seer",
      "text": "Yes, that’s her! Thank you so much!",
      "audio": "audio/ch12/i151-success_00_01_seer_830d1079ff.mp3"
     },
     {
      "who": "narrator",
      "text": "the seer celebrates the reunion. He forgot to mention that the “she” isn’t a living animal: but a toy, with a husk made of gold, clockwork joints, and filigree wings. A real masterpiece, that moves as if it has a life of its own.",
      "audio": "audio/ch12/i151-success_00_02_narrator_a244c0863f.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2 and write down the “Cicada’s Chant” Status on your Campaign Log (Statuses are removed during the next Camp Phase).",
      "audio": "audio/ch12/i151-success_01_00_rules_84d144a1ec.mp3"
     }
    ]
   ]
  },
  {
   "id": "i152",
   "tab": "interaction",
   "title": "#152: Ask him for anything he can give you",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "With so much stuff strewn all over the place, surely the man has something he could afford to give you. So, you ask for it.",
      "audio": "audio/ch12/i152_00_00_narrator_1490563010.mp3"
     },
     {
      "who": "seer",
      "text": "Sure, sure, I’m too busy to look for anything right now, but you can feel free to take whatever you want around here...",
      "audio": "audio/ch12/i152_00_01_seer_6d98786200.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "Place 2 Chest tokens on Map B4-B as indicated by the following illustration. All Chests on this Map tile become safe, and the Heroes don’t need to roll the Trap Die when opening them.",
      "audio": "audio/ch12/i152_01_00_rules_9a1faf054a.mp3"
     }
    ]
   ]
  },
  {
   "id": "i153",
   "tab": "interaction",
   "title": "#153: Question him about what’s happening here",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Curious about the situation, you ask the man what he is doing.",
      "audio": "audio/ch12/i153_00_00_narrator_8b1e90b0fd.mp3"
     },
     {
      "who": "seer",
      "text": "I’m looking for my cicada that allows me to see the future. I’m Claude, the Seer of Xereth, and I can’t stand to be without her for too long. Living in the present is very difficult...",
      "audio": "audio/ch12/i153_00_01_seer_b6604877f0.mp3"
     },
     {
      "who": "narrator",
      "text": "he replies, even though it doesn’t explain so much.",
      "audio": "audio/ch12/i153_00_02_narrator_ea7dd25576.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2 and the Party Leader writes down the “Curiosity” Status on their Campaign Log (Statuses are removed during the next Camp Phase).",
      "audio": "audio/ch12/i153_01_00_rules_08ea80a1ef.mp3"
     }
    ]
   ]
  },
  {
   "id": "i154",
   "tab": "interaction",
   "title": "#154: Interrogate him about what else he saw in your future",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Intrigued by what the man told you when you entered his room, you press him to know more about your future.",
      "audio": "audio/ch12/i154_00_00_narrator_f78dfa6bc9.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If any Hero has the “Cicada’s Chant” Status on their Campaign Log, read Interaction #158. Otherwise, if no Hero has it, read the resolution below:",
      "audio": "audio/ch12/i154_01_00_rules_627057df94.mp3"
     }
    ],
    [
     {
      "who": "seer",
      "text": "I’d tell you, if I could. I’m not a seer, I’m just a receptacle of the Cosmos. I don’t see scenes from my predictions, but I whisper them to my partner while my eyes are blindfolded. She, however, is a fantastic creature: she never forgets any word she ever hears,",
      "audio": "audio/ch12/i154_02_00_seer_f185f5814d.mp3"
     },
     {
      "who": "narrator",
      "text": "the man explains, making less and less sense.",
      "audio": "audio/ch12/i154_02_01_narrator_5b99f2c16e.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If this is the first time that a Hero reads this resolution, you gain FOCUS 2. Otherwise, nothing special happens.",
      "audio": "audio/ch12/i154_03_00_rules_2f1ec46515.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "This resolution does not reduce the Interaction Token, and does not become unavailable.",
      "audio": "audio/ch12/i154_04_00_rules_c8a2bc2390.mp3"
     }
    ]
   ],
   "choices": [
    "i158"
   ],
   "choiceNote": "Only if a Hero has the “Cicada’s Chant” Status (from #151)"
  },
  {
   "id": "i155",
   "tab": "interaction",
   "title": "#155: Ask for help finding your Dearest One",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "Concerned about your own quest, you ask him for help finding your Dearest One.",
      "audio": "audio/ch12/i155_00_00_narrator_cbf99b4907.mp3"
     },
     {
      "who": "seer",
      "text": "Interesting, how things have been vanishing these days, isn’t it?",
      "audio": "audio/ch12/i155_00_01_seer_32f8ff6aa5.mp3"
     },
     {
      "who": "narrator",
      "text": "he answers you rhetorically, without even looking at you.",
      "audio": "audio/ch12/i155_00_02_narrator_8e74158db6.mp3"
     },
     {
      "who": "seer",
      "text": "Don’t worry: ‘seek, and ye shall find it’, the saying goes,",
      "audio": "audio/ch12/i155_00_03_seer_9bdc081561.mp3"
     },
     {
      "who": "narrator",
      "text": "he concludes, making the same speech that seems to be the only one the souls of this place know.",
      "audio": "audio/ch12/i155_00_04_narrator_4869a1dabb.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "You gain FOCUS 2 and the Party Leader writes down the “Certainty” Status on their Campaign Log (Statuses are removed during the next Camp Phase).",
      "audio": "audio/ch12/i155_01_00_rules_38644f98f1.mp3"
     }
    ]
   ],
   "choices": [
    "jailer"
   ],
   "choiceNote": "If this is the Party Leader’s third “Certainty”"
  },
  {
   "id": "i156",
   "tab": "interaction",
   "title": "#156: Your future is virtuous",
   "kicker": "From #158, if a Hero has “Adamant”",
   "paragraphs": [
    [
     {
      "who": "seer",
      "text": "You have chosen virtue, and virtue has chosen you. Do not listen to the lies whispered to you; and do not hesitate when the last time comes: your heart is pure. Stab the phylactery and put an end to the aberration. You are the right person to do it!",
      "audio": "audio/ch12/i156_00_00_seer_cb0f99b1a6.mp3"
     },
     {
      "who": "narrator",
      "text": "the man answers, bringing great comfort to your heart.",
      "audio": "audio/ch12/i156_00_01_narrator_5ddb38f3e2.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader writes down the “Grandeur” Aura on their Campaign Log. As long as they have it (Auras are removed when you receive a Trauma Cube or another Aura), whenever any Hero scores a Critical Hit, they gain: SELF, CLEANSE 2.",
      "audio": "audio/ch12/i156_01_00_rules_6ca7159e55.mp3"
     }
    ]
   ]
  },
  {
   "id": "i157",
   "tab": "interaction",
   "title": "#157: Your future is dangerous",
   "kicker": "From #158, if a Hero has “Sowing Winds” (and none has “Adamant”)",
   "paragraphs": [
    [
     {
      "who": "seer",
      "text": "Your future is cloudy, but it’s not with rain clouds, full of life and joy that darken it. I smell the tar, I see smoke, the Darkness. Your heart has broken down, even though you don’t feel it. Don’t grab the phylactery, or it will grab you. Your purpose will be noble, but your actions will not…",
      "audio": "audio/ch12/i157_00_00_seer_b3e6fb2079.mp3"
     },
     {
      "who": "narrator",
      "text": "the man answers, leaving you even more confused and enraged.",
      "audio": "audio/ch12/i157_00_01_narrator_fb9b99319d.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader writes down the “Hellbent” Aura on their Campaign Log. As long as they have it (Auras are removed when you receive a Trauma Cube or another Aura), whenever any Hero scores a Critical Hit, the attack gains +1 DMG (do not double it due to the critical) per Curse Cube that Hero is holding.",
      "audio": "audio/ch12/i157_01_00_rules_565d7ca19e.mp3"
     }
    ]
   ]
  },
  {
   "id": "i158",
   "tab": "interaction",
   "title": "#158: The cicada’s chant",
   "kicker": "From #154, if a Hero has “Cicada’s Chant”",
   "paragraphs": [
    [
     {
      "who": "narrator",
      "text": "...again reunited with his precious toy, the man does not hesitate to grant your wish. Carefully, as if holding a life in the shell made from his hands, the seer puts his ear to the opening he made between his thumbs, telling you the predictions that the cicada reminds him of.",
      "audio": "audio/ch12/i158_00_00_narrator_636f39bb3b.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "If any Hero has the “Adamant” Outcome on their Campaign Log, read Interaction #156. Otherwise, if they have the “Sowing Winds” Outcome, read Interaction #157. If no Hero has either of these Outcomes on their Campaign Log, read the resolution below:",
      "audio": "audio/ch12/i158_01_00_rules_accef7a821.mp3"
     }
    ],
    [
     {
      "who": "seer",
      "text": "Something has changed just a while ago, I see it in the mists...",
      "audio": "audio/ch12/i158_02_00_seer_50ab390806.mp3"
     },
     {
      "who": "narrator",
      "text": "the man says.",
      "audio": "audio/ch12/i158_02_01_narrator_191e59afb4.mp3"
     },
     {
      "who": "seer",
      "text": "Your future is open, so anything can happen. However, you are destined for greatness. Focus on your journey, and you will do what no one else would; if you take another course, you could ruin everything. Don’t forget that those who walk on the fence must never lean to one side...",
      "audio": "audio/ch12/i158_02_02_seer_c00b9711f3.mp3"
     }
    ],
    [
     {
      "who": "rules",
      "text": "The Party Leader writes down the “Over the Edge” Aura on their Campaign Log. As long as they have it (Auras are removed when you receive a Trauma Cube or another Aura), whenever any Hero scores a Critical Hit, they gain: SELF, FOCUS 1.",
      "audio": "audio/ch12/i158_03_00_rules_fc0322bf9d.mp3"
     }
    ]
   ],
   "choices": [
    "i156",
    "i157"
   ],
   "choiceNote": "#156 if a Hero has “Adamant”; otherwise #157 if a Hero has “Sowing Winds”. With neither, use the resolution above."
  }
 ],
 "interactions": [
  {
   "label": "Morlokin, the Blacksmith",
   "page": 27,
   "image": "img/boi-27.jpg",
   "when": "When a Hero interacts with the Interaction token for page 27 (its placement is not shown in the Adventure Book)",
   "options": [
    "i134",
    "i135",
    "i136",
    "i137",
    "i138"
   ],
   "hotspots": {
    "i134": [
     12,
     38
    ],
    "i135": [
     21,
     22
    ],
    "i136": [
     61,
     20
    ],
    "i137": [
     74,
     36
    ],
    "i138": [
     80,
     60
    ]
   }
  },
  {
   "label": "The Ranger and the Apparition",
   "page": 28,
   "image": "img/boi-28.jpg",
   "when": "When a Hero interacts with the Interaction token for page 28 (its placement is not shown in the Adventure Book)",
   "options": [
    "i139",
    "i140",
    "i141",
    "i142",
    "i143",
    "i144"
   ],
   "hotspots": {
    "i139": [
     40,
     70
    ],
    "i140": [
     30,
     14
    ],
    "i141": [
     67,
     21
    ],
    "i142": [
     71,
     34
    ],
    "i143": [
     74,
     47
    ],
    "i144": [
     73,
     62
    ]
   }
  },
  {
   "label": "The Priest and the Paladin",
   "page": 29,
   "image": "img/boi-29.jpg",
   "when": "When a Hero interacts with the Interaction token for page 29 (its placement is not shown in the Adventure Book)",
   "options": [
    "i146",
    "i147",
    "i148",
    "i149",
    "i150"
   ],
   "hotspots": {
    "i146": [
     25,
     18
    ],
    "i147": [
     78,
     55
    ],
    "i148": [
     13,
     72
    ],
    "i149": [
     82,
     38
    ],
    "i150": [
     59,
     13
    ]
   }
  },
  {
   "label": "The Seer of Xereth",
   "page": 30,
   "image": "img/boi-30.jpg",
   "when": "When a Hero interacts with the Interaction token for page 30 (its placement is not shown in the Adventure Book)",
   "options": [
    "i151",
    "i152",
    "i153",
    "i154",
    "i155"
   ],
   "hotspots": {
    "i151": [
     18,
     37
    ],
    "i152": [
     72,
     31
    ],
    "i153": [
     44,
     11
    ],
    "i154": [
     72,
     47
    ],
    "i155": [
     14,
     65
    ]
   }
  }
 ],
 "trackers": [
  {
   "type": "counter",
   "id": "certainty",
   "label": "“Certainty” Statuses (Party Leader)",
   "min": 0,
   "max": 3,
   "start": 0,
   "note": "From #138, #144 (only up to two), #150 and #155.",
   "alerts": {
    "3": "Third “Certainty”! Read “Special Event – The Resentful Jailer” (Play tab)."
   }
  },
  {
   "type": "counter",
   "id": "curiosity",
   "label": "“Curiosity” Statuses (Party Leader)",
   "min": 0,
   "max": 3,
   "start": 0,
   "note": "From #137, #142, #148 and #153. Three of them become the “Storyteller” Outcome in “An Unexpected Reunion”.",
   "alerts": {
    "3": "Three “Curiosity”: the Party Leader will write down “Storyteller” at the end of the Adventure."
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
   "type": "flip",
   "id": "raid",
   "label": "Monster Raid card",
   "faces": [
    "A",
    "B"
   ],
   "note": "Resolve, then flip, each time the Initiative Marker reaches it."
  },
  {
   "type": "counter",
   "id": "raiders",
   "label": "Monsters spawned by Monster Raid",
   "min": 0,
   "max": 4,
   "start": 0,
   "note": "At most four at once.",
   "alerts": {
    "4": "Four raid Monsters: a fifth spawn is skipped and all Heroes take 3 damage instead."
   }
  },
  {
   "type": "counter",
   "id": "monsters",
   "label": "Monsters on the board",
   "min": 0,
   "max": 12,
   "start": 0,
   "note": "All Doors are Locked while there are three or more.",
   "alerts": {
    "3": "Three or more Monsters: all Doors are Locked."
   }
  },
  {
   "type": "checks",
   "id": "log",
   "label": "Campaign Log",
   "items": [
    "A Hero has the “Apathetic” Status (#139, #143, #144 – the next one triggers #145)",
    "A Hero has the “Merciful” Status (#142 – #140 succeeds automatically)",
    "A Hero has the “Cicada’s Chant” Status (#151 – #154 leads to #158)",
    "A Hero has the “Adamant” Outcome (#158 → #156)",
    "A Hero has the “Sowing Winds” Outcome (#158 → #157)",
    "Ronald Keinz joined as a Companion (#140)"
   ]
  }
 ],
 "rewards": "This chapter’s reward is given at the end of “Interlude 03 – the Hand of Fate” and is received only when instructed.<br>Cards taken now, depending on the ending: <b>Bond of Superation</b> if you awaken from the Realmshift; <b>Bracers of Endurance</b> (Party Leader) with “No Time for Goodbyes”; nothing if you pursue the truth about the Ascension.",
 "next": "Chapter 13 – The Ugly Truth (page 56) if you chose to pursue the truth about the Ascension (no Camp Phase in between). Otherwise – if you chose to awaken from the Realmshift, or the adventure ended with “No Time for Goodbyes” – Interlude 03 – The Hand of Fate (page 60), skipping Chapter 13."
};
