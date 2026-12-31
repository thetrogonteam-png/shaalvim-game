// Characters, shops, jobs and learning, carried over from the 2D game.
export default {
 "titles": [
  "Beginner",
  "Masmid",
  "Lamdan",
  "Illui",
  "Talmid Chacham",
  "Rosh Yeshiva"
 ],
 "levels": [
  0,
  60,
  180,
  400,
  800,
  1500
 ],
 "mel": [
  {
   "id": 1,
   "cat": "🌾 Field Work",
   "h": "זורע",
   "e": "Zorea",
   "n": "Planting / Sowing",
   "ic": "🌱",
   "d": "Planting seeds or any act promoting plant growth.",
   "ex": "Planting seeds, watering plants, fertilizing crops.",
   "mem": "A farmer planting – the first step of growing.",
   "game": {
    "type": "plant",
    "desc": "Plant the seeds in fertile soil",
    "inst": "Tap the dark fertile patches to drop seeds. Avoid the rocks!"
   }
  },
  {
   "id": 2,
   "cat": "🌾 Field Work",
   "h": "חורש",
   "e": "Choresh",
   "n": "Plowing",
   "ic": "⛏️",
   "d": "Breaking the earth to prepare it for planting.",
   "ex": "Digging, raking soil, making furrows.",
   "mem": "Ground preparation for planting.",
   "game": {
    "type": "plow",
    "desc": "Drag the plow across the field",
    "inst": "Drag along each row to plow a furrow. Cover every row!"
   }
  },
  {
   "id": 3,
   "cat": "🌾 Field Work",
   "h": "קוצר",
   "e": "Kotzer",
   "n": "Harvesting / Reaping",
   "ic": "🌾",
   "d": "Cutting anything growing from where it is attached.",
   "ex": "Picking fruit, mowing grass, trimming hedges.",
   "mem": "Detaching from its growing place.",
   "game": {
    "type": "reap",
    "desc": "Harvest the ripe wheat",
    "inst": "Tap only the GOLDEN wheat. Leave green stalks alone – they're not ripe!"
   }
  },
  {
   "id": 4,
   "cat": "🌾 Field Work",
   "h": "מעמר",
   "e": "Meamer",
   "n": "Gathering sheaves",
   "ic": "🧺",
   "d": "Collecting detached natural objects into one place.",
   "ex": "Gathering scattered fruit into a pile where it grew.",
   "mem": "Bringing scattered produce together.",
   "game": {
    "type": "gather",
    "desc": "Gather scattered sheaves",
    "inst": "Tap sheaves to pick them up, then tap the basket to deposit. Repeat!"
   }
  },
  {
   "id": 5,
   "cat": "🌾 Field Work",
   "h": "דש",
   "e": "Dosh",
   "n": "Threshing",
   "ic": "🌿",
   "d": "Separating produce from stalks/husks by force.",
   "ex": "Squeezing juice, shelling nuts, separating grain.",
   "mem": "Extracting inside from outside of a plant.",
   "game": {
    "type": "thresh",
    "desc": "Beat the wheat to release grain",
    "inst": "Tap each wheat bundle 3 times to thresh it. Hit all bundles!"
   }
  },
  {
   "id": 6,
   "cat": "🌾 Field Work",
   "h": "זורה",
   "e": "Zoreh",
   "n": "Winnowing",
   "ic": "💨",
   "d": "Using wind to separate chaff from grain.",
   "ex": "Blowing on mixed substances to separate them.",
   "mem": "Wind/blowing to separate.",
   "game": {
    "type": "winnow",
    "desc": "Blow chaff away, keep grain",
    "inst": "Tap and HOLD to blow wind. Light chaff flies off; heavy grain falls back."
   }
  },
  {
   "id": 7,
   "cat": "🌾 Field Work",
   "h": "בורר",
   "e": "Borer",
   "n": "Selecting / Sorting",
   "ic": "🔍",
   "d": "Separating unwanted from wanted in a mixture.",
   "ex": "Sorting mixed items – one of the most common Shabbos issues.",
   "mem": "Take the good, not the bad – by hand, for immediate use.",
   "game": {
    "type": "sort",
    "desc": "Sort good from bad",
    "inst": "Tap only the GOOD items. Bad items lose points and time!"
   }
  },
  {
   "id": 8,
   "cat": "🌾 Field Work",
   "h": "טוחן",
   "e": "Tochen",
   "n": "Grinding",
   "ic": "⚙️",
   "d": "Reducing a substance to smaller particles.",
   "ex": "Grinding pepper, grating hard foods finely.",
   "mem": "Breaking any substance into smaller pieces.",
   "game": {
    "type": "grind",
    "desc": "Grind to the perfect coarseness",
    "inst": "Tap and hold to grind. Release when the meter is in the GREEN zone!"
   }
  },
  {
   "id": 9,
   "cat": "🌾 Field Work",
   "h": "מרקד",
   "e": "Meraked",
   "n": "Sifting",
   "ic": "🪣",
   "d": "Separating fine from coarse using a sieve.",
   "ex": "Sifting flour, using a strainer, filtering.",
   "mem": "Using mesh/holes to separate fine from coarse.",
   "game": {
    "type": "sift",
    "desc": "Shake the sieve to sift flour",
    "inst": "Tap rapidly to shake. Fine flour falls through; lumps stay on top."
   }
  },
  {
   "id": 10,
   "cat": "🌾 Field Work",
   "h": "לש",
   "e": "Lash",
   "n": "Kneading",
   "ic": "🍞",
   "d": "Combining particles into a unified mass with liquid.",
   "ex": "Kneading dough, mixing cement, making paste.",
   "mem": "Creating a unified dough from powder and liquid.",
   "game": {
    "type": "knead",
    "desc": "Knead the dough in rhythm",
    "inst": "Tap in time with the beat (about 1 per second). Too fast or slow ruins the dough!"
   }
  },
  {
   "id": 11,
   "cat": "🌾 Field Work",
   "h": "אופה / מבשל",
   "e": "Ofeh / Mevashel",
   "n": "Baking / Cooking",
   "ic": "🔥",
   "d": "Changing a substance through heat.",
   "ex": "Cooking, baking or frying, or heating a liquid to yad soledes bo.",
   "mem": "Any heat that changes the nature of food.",
   "game": {
    "type": "bake",
    "desc": "Keep oven in the right temperature zone",
    "inst": "Press UP/DOWN (or tap upper/lower half) to adjust heat. Keep the needle in GREEN!"
   }
  },
  {
   "id": 12,
   "cat": "🧵 Textile Work",
   "h": "גוזז את הצמר",
   "e": "Gozez",
   "n": "Shearing wool",
   "ic": "✂️",
   "d": "Cutting/removing something attached to a living being.",
   "ex": "Cutting hair, trimming nails, shearing wool.",
   "mem": "Removing anything growing from a living being.",
   "game": {
    "type": "shear",
    "desc": "Shear only the overgrown wool",
    "inst": "Tap puffy wool patches. Skip already-shorn (small) patches!"
   }
  },
  {
   "id": 13,
   "cat": "🧵 Textile Work",
   "h": "מלבן",
   "e": "Melaben",
   "n": "Whitening / Washing",
   "ic": "🧼",
   "d": "Cleaning or whitening fabric.",
   "ex": "Laundering clothes, scrubbing, wringing cloth.",
   "mem": "Cleaning any material – especially cloth.",
   "game": {
    "type": "wash",
    "desc": "Scrub stains out of cloth",
    "inst": "Drag over stains to scrub them away."
   }
  },
  {
   "id": 14,
   "cat": "🧵 Textile Work",
   "h": "מנפץ",
   "e": "Menapetz",
   "n": "Combing / Beating fibers",
   "ic": "🪮",
   "d": "Combing or beating wool/flax to separate fibers.",
   "ex": "Combing wool, beating raw flax.",
   "mem": "Disentangling and aligning fibers.",
   "game": {
    "type": "comb",
    "desc": "Comb the tangled fibers",
    "inst": "Drag the comb (mouse) across tangles. Long sweeps work best!"
   }
  },
  {
   "id": 15,
   "cat": "🧵 Textile Work",
   "h": "צובע",
   "e": "Tzovea",
   "n": "Dyeing",
   "ic": "🎨",
   "d": "Coloring any material.",
   "ex": "Dyeing cloth or applying paint.",
   "mem": "Adding lasting color to something.",
   "game": {
    "type": "dye",
    "desc": "Mix the target color",
    "inst": "Use the R/G/B buttons to mix paint matching the target color shown!"
   }
  },
  {
   "id": 16,
   "cat": "🧵 Textile Work",
   "h": "טווה",
   "e": "Toveh",
   "n": "Spinning",
   "ic": "🧶",
   "d": "Twisting fibers into thread.",
   "ex": "Spinning wool, twisting cord.",
   "mem": "Creating thread from raw fibers.",
   "game": {
    "type": "spin",
    "desc": "Keep the spindle at the right speed",
    "inst": "Tap to spin. Match the tap rate to the target tempo shown!"
   }
  },
  {
   "id": 17,
   "cat": "🧵 Textile Work",
   "h": "מיסך",
   "e": "Meisach",
   "n": "Warping threads",
   "ic": "🪡",
   "d": "Setting up the long warp threads on a loom.",
   "ex": "Stretching warp threads on a loom.",
   "mem": "Preparing the loom's vertical threads.",
   "game": {
    "type": "warp",
    "desc": "Thread the loom pegs in order",
    "inst": "Tap the pegs in numerical order (1, 2, 3...). Faster = bonus!"
   }
  },
  {
   "id": 18,
   "cat": "🧵 Textile Work",
   "h": "עושה שתי בתי נירין",
   "e": "Oseh Shtei Batei Nirin",
   "n": "Making heddles",
   "ic": "🪢",
   "d": "Making the heddles that lift warp threads.",
   "ex": "Tying loops on the heddle bar of a loom.",
   "mem": "Two loops to lift threads alternately.",
   "game": {
    "type": "heddle",
    "desc": "Match thread pairs",
    "inst": "Tap two matching colored threads to pair them as a heddle!"
   }
  },
  {
   "id": 19,
   "cat": "🧵 Textile Work",
   "h": "אורג שני חוטין",
   "e": "Oreg",
   "n": "Weaving two threads",
   "ic": "🪡",
   "d": "Weaving threads into cloth.",
   "ex": "Weaving on a loom, crocheting tightly.",
   "mem": "Crossing weft over and under warp.",
   "game": {
    "type": "weave",
    "desc": "Weave the pattern over-under",
    "inst": "Tap alternating squares in each row to weave the correct pattern!"
   }
  },
  {
   "id": 20,
   "cat": "🧵 Textile Work",
   "h": "פוצע שני חוטין",
   "e": "Potzea",
   "n": "Separating threads",
   "ic": "➗",
   "d": "Separating or undoing woven threads.",
   "ex": "Pulling apart woven cloth.",
   "mem": "Undoing what was woven.",
   "game": {
    "type": "sort",
    "desc": "Pick out woven threads",
    "inst": "Tap only THREADS (🧵). Avoid finished cloth!"
   }
  },
  {
   "id": 21,
   "cat": "🪢 Knots & Sewing",
   "h": "קושר",
   "e": "Kosher",
   "n": "Tying",
   "ic": "🪢",
   "d": "Tying a knot that is permanent or skillful.",
   "ex": "Permanent knots – forbidden. Temporary slipknots – permitted.",
   "mem": "Skill + permanence = forbidden.",
   "game": {
    "type": "quiz",
    "desc": "Permanent or temporary knot?",
    "inst": "Tap PERMANENT (forbidden) or TEMPORARY (allowed) for each knot shown!"
   }
  },
  {
   "id": 22,
   "cat": "🪢 Knots & Sewing",
   "h": "מתיר",
   "e": "Matir",
   "n": "Untying",
   "ic": "🔓",
   "d": "Undoing a knot of the forbidden type.",
   "ex": "Untying permanent knots.",
   "mem": "Reversing the act of Kosher.",
   "game": {
    "type": "quiz",
    "desc": "Which knots can you untie?",
    "inst": "Tap UNTIE only on temporary knots. Leave permanent knots ALONE!"
   }
  },
  {
   "id": 23,
   "cat": "🪢 Knots & Sewing",
   "h": "תופר שתי תפירות",
   "e": "Tofer",
   "n": "Sewing two stitches",
   "ic": "🧵",
   "d": "Joining two pieces with stitching.",
   "ex": "Sewing fabric, stapling paper.",
   "mem": "Joining two separate items lastingly.",
   "game": {
    "type": "sew",
    "desc": "Sew along the seam line",
    "inst": "Tap each stitch dot in order along the dashed seam!"
   }
  },
  {
   "id": 24,
   "cat": "🪢 Knots & Sewing",
   "h": "קורע על מנת לתפור שתי תפירות",
   "e": "Korea",
   "n": "Tearing for the purpose of sewing",
   "ic": "✂️",
   "d": "Tearing in a constructive way.",
   "ex": "Tearing cloth to re-sew it properly.",
   "mem": "Destruction with a constructive purpose.",
   "game": {
    "type": "quiz",
    "desc": "Constructive tear or destructive?",
    "inst": "Tap CONSTRUCTIVE (forbidden, like tearing to repair) or DESTRUCTIVE (just damage)."
   }
  },
  {
   "id": 25,
   "cat": "🦌 Animal Work",
   "h": "צד צבי",
   "e": "Tzad",
   "n": "Trapping",
   "ic": "🪤",
   "d": "Trapping or confining a living creature.",
   "ex": "Catching insects, closing a door on a bird.",
   "mem": "Bringing a creature under your control.",
   "game": {
    "type": "trap",
    "desc": "Snap the trap at the right moment",
    "inst": "Tap when the deer 🦌 crosses the trap zone (highlighted in red)!"
   }
  },
  {
   "id": 26,
   "cat": "🦌 Animal Work",
   "h": "שוחט",
   "e": "Shochet",
   "n": "Slaughtering",
   "ic": "🔪",
   "d": "Taking the life of a living creature.",
   "ex": "Slaughtering an animal, or taking the life of any living creature.",
   "mem": "Causing death of any living thing.",
   "game": {
    "type": "sort",
    "desc": "Identify shechita-related items",
    "inst": "Tap only ACTIONS that involve taking life. Skip the harmless ones."
   }
  },
  {
   "id": 27,
   "cat": "🦌 Animal Work",
   "h": "מפשיט",
   "e": "Mafshit",
   "n": "Skinning",
   "ic": "🥩",
   "d": "Removing the hide from an animal.",
   "ex": "Skinning, peeling animal hide.",
   "mem": "Separating hide from carcass.",
   "game": {
    "type": "plow",
    "desc": "Drag the knife along the hide outline",
    "inst": "Drag along the dashed line without going off!"
   }
  },
  {
   "id": 28,
   "cat": "🦌 Animal Work",
   "h": "מולח",
   "e": "Moleach",
   "n": "Salting / Curing",
   "ic": "🧂",
   "d": "Salting hide to preserve it.",
   "ex": "Salting a hide as part of tanning it.",
   "mem": "Preserving with salt.",
   "game": {
    "type": "sort",
    "desc": "Sprinkle salt evenly on the hide",
    "inst": "Tap salt-shaker locations across the hide. Cover every section!"
   }
  },
  {
   "id": 29,
   "cat": "🦌 Animal Work",
   "h": "מעבד את עורו",
   "e": "Meabed",
   "n": "Tanning leather",
   "ic": "🐂",
   "d": "Processing hide into leather.",
   "ex": "Tanning leather, treating skins.",
   "mem": "Transforming hide into a finished material.",
   "game": {
    "type": "wash",
    "desc": "Rub treatment into the hide",
    "inst": "Drag back-and-forth on the hide to work in the treatment."
   }
  },
  {
   "id": 30,
   "cat": "🦌 Animal Work",
   "h": "ממחק",
   "e": "Memachek",
   "n": "Smoothing",
   "ic": "🪨",
   "d": "Smoothing/polishing a surface.",
   "ex": "Sanding wood, polishing leather, even smearing wax.",
   "mem": "Making something smooth and even.",
   "game": {
    "type": "wash",
    "desc": "Polish the surface smooth",
    "inst": "Drag over rough patches until everything looks smooth."
   }
  },
  {
   "id": 31,
   "cat": "🦌 Animal Work",
   "h": "מחתך",
   "e": "Mechatech",
   "n": "Cutting to size",
   "ic": "📏",
   "d": "Cutting to a precise measure.",
   "ex": "Cutting cloth to fit a pattern, trimming wood to spec.",
   "mem": "Cutting to a deliberate size.",
   "game": {
    "type": "sew",
    "desc": "Cut along the dashed line",
    "inst": "Tap each cut point in order along the dashed measurement line!"
   }
  },
  {
   "id": 32,
   "cat": "✍️ Writing & Building",
   "h": "כותב שתי אותיות",
   "e": "Kotev",
   "n": "Writing two letters",
   "ic": "✍️",
   "d": "Writing two or more letters of meaning.",
   "ex": "Writing, typing, drawing letters – even with a finger in dust.",
   "mem": "Forming meaningful written marks.",
   "game": {
    "type": "write",
    "desc": "Trace the Hebrew letters",
    "inst": "Tap the numbered dots in order to trace each letter shape!"
   }
  },
  {
   "id": 33,
   "cat": "✍️ Writing & Building",
   "h": "מוחק על מנת לכתוב שתי אותיות",
   "e": "Mochek",
   "n": "Erasing for the purpose of writing",
   "ic": "🧽",
   "d": "Erasing to create space for new writing.",
   "ex": "Erasing letters to write new ones.",
   "mem": "Destructive act with constructive purpose.",
   "game": {
    "type": "wash",
    "desc": "Erase the marks from the page",
    "inst": "Drag over the black marks to erase them all!"
   }
  },
  {
   "id": 34,
   "cat": "✍️ Writing & Building",
   "h": "בונה",
   "e": "Boneh",
   "n": "Building",
   "ic": "🏗️",
   "d": "Building or assembling a permanent structure.",
   "ex": "Building, or putting up a permanent structure or tent.",
   "mem": "Making a lasting structure.",
   "game": {
    "type": "build",
    "desc": "Stack blocks to build a wall",
    "inst": "Tap to drop each block. Align them as a stable stack!"
   }
  },
  {
   "id": 35,
   "cat": "✍️ Writing & Building",
   "h": "סותר",
   "e": "Soter",
   "n": "Demolishing",
   "ic": "💥",
   "d": "Tearing down for the purpose of rebuilding.",
   "ex": "Demolishing a structure with intent to rebuild.",
   "mem": "Constructive demolition.",
   "game": {
    "type": "demolish",
    "desc": "Carefully remove blocks",
    "inst": "Tap only the loose blocks (red). Don't topple the structure!"
   }
  },
  {
   "id": 36,
   "cat": "🔥 Fire & Final",
   "h": "מכבה",
   "e": "Mechabeh",
   "n": "Extinguishing",
   "ic": "💧",
   "d": "Putting out a fire in a constructive way.",
   "ex": "Extinguishing flames, snuffing candles for a purpose.",
   "mem": "Stopping fire on purpose.",
   "game": {
    "type": "extinguish",
    "desc": "Put out the fires before they spread",
    "inst": "Tap each 🔥 to extinguish it. Hurry – they spread!"
   }
  },
  {
   "id": 37,
   "cat": "🔥 Fire & Final",
   "h": "מבעיר",
   "e": "Mavir",
   "n": "Kindling / Igniting",
   "ic": "🔥",
   "d": "Starting or feeding a fire.",
   "ex": "Lighting a match or adding fuel to a fire. Poskim discuss which melacha electricity involves; in practice it is not used.",
   "mem": "Creating or growing fire/energy.",
   "game": {
    "type": "kindle",
    "desc": "Build the fire by adding kindling",
    "inst": "Tap rapidly to feed wood to the fire. Keep the flame meter high!"
   }
  },
  {
   "id": 38,
   "cat": "🔥 Fire & Final",
   "h": "מכה בפטיש",
   "e": "Makeh BePatish",
   "n": "Final hammer blow",
   "ic": "🔨",
   "d": "The finishing touch that completes an item.",
   "ex": "The final blow that completes a vessel – applies to any \"completion\" act.",
   "mem": "Finishing what was begun.",
   "game": {
    "type": "hammer",
    "desc": "Strike at the perfect moment",
    "inst": "Tap when the indicator passes through the GREEN ZONE – one shot only!"
   }
  },
  {
   "id": 39,
   "cat": "🔥 Fire & Final",
   "h": "מוציא מרשות לרשות",
   "e": "Motzi MiReshut",
   "n": "Carrying between domains",
   "ic": "🚪",
   "d": "Carrying an object from one domain to another.",
   "ex": "Carrying outside an eruv, between private and public domains.",
   "mem": "Transferring objects across domain lines.",
   "game": {
    "type": "carry",
    "desc": "Sort items into the right domain",
    "inst": "Tap an item, then tap PRIVATE or PUBLIC to place it correctly!"
   }
  }
 ],
 "books": [
  {
   "id": "berachot",
   "s": "Berachos",
   "c": "#8b2222",
   "pages": [
    {
     "t": "Berachos 2a – When to Recite Shema",
     "h": "מֵאֵימָתַי קוֹרִין אֶת שְׁמַע בְּעַרְבִית? מִשָּׁעָה שֶׁהַכֹּהֲנִים נִכְנָסִים לֶאֱכֹל בִּתְרוּמָתָן",
     "e": "From when does one recite the Shema in the evening? From when the Kohanim enter to eat their teruma.",
     "comm": "The Kohanim eat terumah once the stars come out. The Gemara asks why the Mishna did not simply say “from when the stars come out”, and answers that it is teaching us a second halacha along the way."
    },
    {
     "t": "Berachos 4b – Shema at Bedtime",
     "h": "אַף עַל פִּי שֶׁקָּרָא אָדָם קְרִיאַת שְׁמַע בְּבֵית הַכְּנֶסֶת, מִצְוָה לִקְרוֹתוֹ עַל מִטָּתוֹ",
     "e": "Even though a person recited Shema in shul, it is a mitzvah to recite it at his bedside.",
     "comm": "Rabbi Yehoshua ben Levi teaches this. The Gemara goes on (5a) to ask whether a talmid chacham, whose mind is always on his learning, needs it too."
    }
   ]
  },
  {
   "id": "avot",
   "s": "Pirkei Avos",
   "c": "#1a5a8b",
   "pages": [
    {
     "t": "Avos 1:1 – The Chain of Tradition",
     "h": "מֹשֶׁה קִבֵּל תּוֹרָה מִסִּינַי, וּמְסָרָהּ לִיהוֹשֻׁעַ, וִיהוֹשֻׁעַ לִזְקֵנִים",
     "e": "Moses received the Torah from Sinai and transmitted it to Joshua; Joshua to the Elders; the Elders to the Prophets.",
     "comm": "The opening Mishnah establishes the unbroken chain from Sinai. The word 'received' (kibel) implies Torah was not invented but received – it came from Above."
    },
    {
     "t": "Avos 1:2 – Three Pillars",
     "h": "עַל שְׁלֹשָׁה דְבָרִים הָעוֹלָם עוֹמֵד: עַל הַתּוֹרָה, וְעַל הָעֲבוֹדָה, וְעַל גְּמִילוּת חֲסָדִים",
     "e": "The world stands on three things: Torah, Divine Service, and Acts of Loving Kindness.",
     "comm": "Shimon HaTzaddik teaches civilization rests on intellectual/spiritual growth (Torah), connection to God (Avodah), and ethical treatment of others (Chesed)."
    },
    {
     "t": "Avos 4:1 – Who is Wise?",
     "h": "אֵיזֶהוּ חָכָם? הַלּוֹמֵד מִכָּל אָדָם. אֵיזֶהוּ גִבּוֹר? הַכּוֹבֵשׁ אֶת יִצְרוֹ",
     "e": "\"Who is wise? One who learns from every person. Who is mighty? One who conquers his inclination.\"",
     "comm": "Ben Zoma redefines wisdom as humility, and strength as self-control. Revolutionary definitions that stand against conventional wisdom of the world."
    }
   ]
  },
  {
   "id": "bk",
   "s": "Bava Kamma",
   "c": "#2a6b2a",
   "pages": [
    {
     "t": "Bava Kamma 2a – Four Categories of Damage",
     "h": "אַרְבָּעָה אֲבוֹת נְזִיקִין: הַשּׁוֹר וְהַבּוֹר וְהַמַּבְעֶה וְהַהֶבְעֵר",
     "e": "There are four primary categories of damage: the ox, the pit, the maveh, and fire.",
     "comm": "What is maveh? Rav says it is a person who damages; Shmuel says it is “tooth”, an animal that eats what is not its owner’s (Bava Kamma 3b)."
    }
   ]
  },
  {
   "id": "bereishit",
   "s": "Bereishit",
   "c": "#6b4a00",
   "pages": [
    {
     "t": "Bereishit 1:1 – In the Beginning",
     "h": "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ",
     "e": "In the beginning, God created the heavens and the earth.",
     "comm": "Rashi: Why does Torah begin with Creation rather than the first commandment? To establish God's ownership of the land – so nations cannot claim Israel was stolen."
    },
    {
     "t": "Bereishit 2:3 – The First Shabbos",
     "h": "וַיְבָרֶךְ אֱלֹהִים אֶת יוֹם הַשְּׁבִיעִי וַיְקַדֵּשׁ אֹתוֹ",
     "e": "And God blessed the seventh day and sanctified it, because on it He rested from all His work.",
     "comm": "Shabbos is embedded in Creation itself – not just a law but a cosmic reality built into the structure of time itself."
    }
   ]
  },
  {
   "id": "shabbat",
   "s": "Masechet Shabbos",
   "c": "#4a1a6b",
   "pages": [
    {
     "t": "Shabbos 2a – Carrying Out",
     "h": "יְצִיאוֹת הַשַּׁבָּת שְׁתַּיִם שֶׁהֵן אַרְבַּע בִּפְנִים, וּשְׁתַּיִם שֶׁהֵן אַרְבַּע בַּחוּץ",
     "e": "The acts of carrying out on Shabbos are two that are four inside, and two that are four outside.",
     "comm": "The first Mishna of the masechta uses a poor man and a homeowner passing something through a doorway to show who has carried from one domain to another."
    },
    {
     "t": "Shabbos 73a – The 39 Melachos",
     "h": "אֲבוֹת מְלָאכוֹת אַרְבָּעִים חָסֵר אַחַת",
     "e": "The primary categories of melacha are forty minus one.",
     "comm": "This is the Mishna in Perek Klal Gadol (7:2). On 49b the Gemara connects the number to the work done to build the Mishkan."
    }
   ]
  },
  {
   "id": "tehillim",
   "s": "Tehillim",
   "c": "#1a3a6b",
   "pages": [
    {
     "t": "Tehillim 1 – The Way of the Righteous",
     "h": "אַשְׁרֵי הָאִישׁ אֲשֶׁר לֹא הָלַךְ בַּעֲצַת רְשָׁעִים",
     "e": "Blessed is the man who has not walked in the counsel of the wicked.",
     "comm": "Tehillim opens defining the righteous man by what he avoids. Walking → standing → sitting: the progression shows how sin deepens gradually."
    },
    {
     "t": "Tehillim 23 – The Lord is My Shepherd",
     "h": "ה׳ רֹעִי לֹא אֶחְסָר",
     "e": "Hashem is my shepherd, I shall not want.",
     "comm": "David draws on his shepherd experience to describe trust in divine care through life's valleys. It is sung at Shalosh Seudos in many communities."
    }
   ]
  }
 ],
 "shop": [
  {
   "id": "coffee",
   "ic": "☕",
   "n": "Coffee",
   "p": 5,
   "e": 20,
   "d": "Energy +20",
   "xp": 2
  },
  {
   "id": "kugel",
   "ic": "🥘",
   "n": "Shabbos Kugel",
   "p": 8,
   "e": 30,
   "d": "Energy +30",
   "xp": 5
  },
  {
   "id": "soda",
   "ic": "🥤",
   "n": "Cold Soda",
   "p": 3,
   "e": 15,
   "d": "Energy +15",
   "xp": 1
  },
  {
   "id": "rugelach",
   "ic": "🍪",
   "n": "Rugelach",
   "p": 4,
   "e": 10,
   "d": "Energy +10",
   "xp": 2
  },
  {
   "id": "wine",
   "ic": "🍷",
   "n": "Kiddush Wine",
   "p": 10,
   "e": 5,
   "d": "+10 XP + Energy",
   "xp": 10
  },
  {
   "id": "host_gift",
   "ic": "🎁",
   "n": "Shabbos Host Gift",
   "p": 25,
   "e": 0,
   "d": "For your Shabbos host family",
   "xp": 5
  },
  {
   "id": "sunscreen",
   "ic": "🧴",
   "n": "Sunscreen",
   "p": 6,
   "e": 0,
   "d": "For the lifeguard",
   "xp": 1
  }
 ],
 "tasks": [
  {
   "id": "t_kugel",
   "npcId": "rebbetzin_goldstein",
   "icon": "🥘",
   "label": "Get Shabbos Kugel",
   "bubble": "📋 Need help!",
   "ask": "Shabbos is soon and I need a Shabbos Kugel from the Makolet! Could you help?",
   "fetchItem": "kugel",
   "fetchName": "Shabbos Kugel",
   "rewardXP": 25,
   "rewardCoins": 15,
   "thanks": "You're a lifesaver! Please come for Shabbos – our door is always open!",
   "cooldownMs": 120000,
   "store": "Makolet"
  },
  {
   "id": "t_coffee",
   "npcId": "moshe_student",
   "icon": "☕",
   "label": "Get Coffee",
   "bubble": "📋 Need help!",
   "ask": "I've been learning since Shacharis and I'm fading! Can you get me a coffee?",
   "fetchItem": "coffee",
   "fetchName": "Coffee",
   "rewardXP": 15,
   "rewardCoins": 8,
   "thanks": "You're a mensch! Come sit with me at seder tonight!",
   "cooldownMs": 90000,
   "store": "Makolet"
  },
  {
   "id": "t_wine",
   "npcId": "neighbour_walk",
   "icon": "🍷",
   "label": "Get Kiddush Wine",
   "bubble": "📋 Need help!",
   "ask": "Can you grab a bottle of Kiddush wine from the Makolet for Shabbos? I'll reward you!",
   "fetchItem": "wine",
   "fetchName": "Kiddush Wine",
   "rewardXP": 20,
   "rewardCoins": 12,
   "thanks": "Beautiful! Good Shabbos – come join us for Kiddush!",
   "cooldownMs": 150000,
   "store": "Makolet"
  },
  {
   "id": "t_soda",
   "npcId": "child_play",
   "icon": "🥤",
   "label": "Get a Soda",
   "bubble": "📋 Claim task!",
   "ask": "Can you get me a cold soda from the Makolet? I'll give you my allowance!",
   "fetchItem": "soda",
   "fetchName": "Cold Soda",
   "rewardXP": 10,
   "rewardCoins": 6,
   "thanks": "Thank you! You're the best! Come play in the park with us!",
   "cooldownMs": 60000,
   "store": "Makolet"
  },
  {
   "id": "t_book",
   "npcId": "student2",
   "icon": "📗",
   "label": "Get a Sefer",
   "bubble": "📋 Claim task!",
   "ask": "Could you pick up a new sefer for me from the Sefer Store in Shlav Bet? I’ll pay you for your time.",
   "fetchItem": "book",
   "fetchName": "New Sefer",
   "rewardXP": 20,
   "rewardCoins": 10,
   "thanks": "Yasher Koach! This is exactly what I needed for my shiur tonight!",
   "cooldownMs": 120000,
   "store": "Sefer Store"
  },
  {
   "id": "t_sunscreen",
   "npcId": "lifeguard",
   "icon": "🧴",
   "label": "Get Sunscreen",
   "ask": "I’m out here in the sun all day and I forgot sunscreen. Could you grab some from the Makolet?",
   "fetchItem": "sunscreen",
   "fetchName": "Sunscreen",
   "store": "Makolet",
   "rewardXP": 15,
   "rewardCoins": 10,
   "thanks": "You saved my nose. Go on, swim some laps!"
  }
 ],
 "jobs": [
  {
   "id": "wj_tzitzit",
   "icon": "🧵",
   "name": "String Tzitzis",
   "desc": "Tie the knots and windings on a pair of tzitzis.",
   "detail": "Each corner has 8 threads and 5 double knots. The common Ashkenazi custom is 7, 8, 11 and 13 windings between them, 39 in all.",
   "xp": 15,
   "coins": 10,
   "energyCost": 8,
   "cooldownMs": 22500,
   "mgInstructions": "Tap the glowing knot dots before they fade – 13 in a row!"
  },
  {
   "id": "wj_batim",
   "icon": "📦",
   "name": "Shape Tefillin Batim",
   "desc": "Mould leather boxes (batim) from a single hide.",
   "detail": "The boxes must be perfectly square, and are made from the hide of a kosher animal.",
   "xp": 25,
   "coins": 18,
   "energyCost": 12,
   "cooldownMs": 45000,
   "mgInstructions": "Drag the 4 corners to match the gold square outline!"
  },
  {
   "id": "wj_parshiyot",
   "icon": "📜",
   "name": "Write Parshiyos",
   "desc": "Write the four parshiyos for tefillin.",
   "detail": "The four parshiyos are Kadesh, Vehaya Ki Yeviacha, Shema, and Vehaya Im Shamoa. They must be written in order.",
   "xp": 40,
   "coins": 30,
   "energyCost": 20,
   "cooldownMs": 75000,
   "mgInstructions": "Tap the Hebrew letter you see, ten in a row!"
  },
  {
   "id": "wj_retzuot",
   "icon": "🖤",
   "name": "Dye Tefillin Straps",
   "desc": "Dye the retzuos pure black with kosher dye.",
   "detail": "The outer side of the straps must be black: halacha l’Moshe miSinai.",
   "xp": 18,
   "coins": 12,
   "energyCost": 10,
   "cooldownMs": 37500,
   "mgInstructions": "Tap to add dye – keep the level in the GREEN ZONE!"
  },
  {
   "id": "wj_wool",
   "icon": "🐑",
   "name": "Prepare Tzitzis Wool",
   "desc": "Spin and prepare wool threads for tzitzis.",
   "detail": "Threads must be spun lishmah – with intent for the mitzvah.",
   "xp": 12,
   "coins": 8,
   "energyCost": 6,
   "cooldownMs": 18750,
   "mgInstructions": "Tap to spin – hold the wheel speed in the green gauge zone!"
  },
  {
   "id": "wj_assemble",
   "icon": "✅",
   "name": "Assemble Complete Tefillin",
   "desc": "Put together a full pair: batim, parshiyos, straps.",
   "detail": "A finished pair is checked carefully by a sofer before anyone wears it.",
   "xp": 60,
   "coins": 50,
   "energyCost": 25,
   "cooldownMs": 105000,
   "mgInstructions": "Tap the 4 components in the correct assembly order!"
  }
 ],
 "clothes": [
  {
   "id": "cl_suit",
   "icon": "🤵",
   "name": "Shabbos Suit",
   "desc": "A full black suit – the yeshiva standard.",
   "detail": "Every bochur needs a proper black suit for Shabbos and Yom Tov.",
   "price": 350,
   "xpBonus": 30,
   "energyBonus": 0,
   "wearEffect": "Shabbos suit equipped – +5% XP on Shabbos learning!"
  },
  {
   "id": "cl_bekishe",
   "icon": "🧥",
   "name": "Shabbos Bekishe",
   "desc": "Traditional long silk bekishe for Shabbos.",
   "detail": "A bekishe (long coat) is the Chassidic Shabbos garment.",
   "price": 420,
   "xpBonus": 35,
   "energyBonus": 5,
   "wearEffect": "Bekishe equipped – you look like a real Shabbos king!"
  },
  {
   "id": "cl_davening",
   "icon": "🥼",
   "name": "Davening Jacket",
   "desc": "A lightweight jacket worn over clothes for davening.",
   "detail": "A jacket for davening, as one would dress to stand before a king.",
   "price": 180,
   "xpBonus": 20,
   "energyBonus": 0,
   "wearEffect": "Davening jacket equipped – full kavanah mode!"
  },
  {
   "id": "cl_shabbos_shoes",
   "icon": "👞",
   "name": "Shabbos Shoes",
   "desc": "Polished black leather shoes for Shabbos.",
   "detail": "Leather shoes are the traditional Shabbos footwear.",
   "price": 220,
   "xpBonus": 15,
   "energyBonus": 0,
   "wearEffect": "Shabbos shoes on – your walk has extra dignity!"
  },
  {
   "id": "cl_tie",
   "icon": "👔",
   "name": "Silk Shabbos Tie",
   "desc": "A classic black silk tie for Shabbos.",
   "detail": "A tie completes the Shabbos look – elegant and befitting a talmid chacham.",
   "price": 120,
   "xpBonus": 10,
   "energyBonus": 0,
   "wearEffect": "Silk tie on – looking sharp for Shabbos!"
  },
  {
   "id": "cl_hat",
   "icon": "🎩",
   "name": "Black Borsalino Hat",
   "desc": "The classic black felt hat – a yeshiva icon.",
   "detail": "The Borsalino is the symbol of the yeshiva world.",
   "price": 280,
   "xpBonus": 25,
   "energyBonus": 0,
   "wearEffect": "Borsalino equipped – instant talmid chacham energy!",
   "setsGHat": true
  },
  {
   "id": "cl_white_shirt",
   "icon": "👕",
   "name": "White Shabbos Shirt",
   "desc": "A crisp white dress shirt for Shabbos.",
   "detail": "White is the colour of purity. Ironed perfectly for the elevated Shabbos state.",
   "price": 95,
   "xpBonus": 8,
   "energyBonus": 0,
   "wearEffect": "White shirt on – pure and ready for Shabbos!"
  },
  {
   "id": "cl_gartel",
   "icon": "🪢",
   "name": "Gartel (Prayer Belt)",
   "desc": "A woven belt worn over clothes during davening.",
   "detail": "Worn in many Chassidic communities during davening.",
   "price": 85,
   "xpBonus": 10,
   "energyBonus": 5,
   "wearEffect": "Gartel on – heart and mind fully focused on tefilla!"
  },
  {
   "id": "cl_full_shabbos",
   "icon": "✨",
   "name": "Complete Shabbos Outfit",
   "desc": "The full package – suit, hat, shoes, tie, shirt.",
   "detail": "Dressing well is part of kavod Shabbos.",
   "price": 1200,
   "xpBonus": 100,
   "energyBonus": 20,
   "wearEffect": "Full Shabbos outfit! Maximum kavod Shabbos! +10% all XP!",
   "fullOutfit": true
  }
 ],
 "orders": [
  {
   "id": "del_tzitzit_Stein",
   "npcId": "Stein",
   "npcLabel": "Rabbi Stein",
   "jobId": "wj_tzitzit",
   "itemName": "Tzitzis",
   "itemIcon": "🧵",
   "bubble": "📦 Need tzitzis!",
   "requestText": "Shalom! My son's bar mitzvah is coming up and I need a fresh pair of hand-tied tzitzis. Could you bring me a pair from the workshop? I'll pay very well!",
   "thanksText": "Incredible! Look at the beautiful knots! My son will be so proud. You MUST come for Shabbos this week – the whole family wants to thank you!",
   "rewardXP": 50,
   "rewardCoins": 60,
   "repeatable": true,
   "cooldownMs": 150000,
   "requires": [
    {
     "jobId": "wj_tzitzit",
     "qty": 2
    }
   ]
  },
  {
   "id": "del_tefillin_Mishpacha",
   "npcId": "Mishpacha_house",
   "npcLabel": "Rabbi Mishpacha",
   "jobId": "wj_assemble",
   "itemName": "Complete Tefillin",
   "itemIcon": "✅",
   "bubble": "📦 Need tefillin!",
   "requestText": "I have a student whose tefillin are worn out and he can't afford new ones. Could you assemble a complete pair from the workshop? A tremendous mitzvah – I'll compensate you generously.",
   "thanksText": "Words cannot express my gratitude. This student will wear these every morning for years. You've fulfilled tzedaka and gemilut chasadim at once. Come learn with me tonight!",
   "rewardXP": 100,
   "rewardCoins": 120,
   "repeatable": true,
   "cooldownMs": 300000,
   "requires": [
    {
     "jobId": "wj_batim",
     "qty": 1
    },
    {
     "jobId": "wj_parshiyot",
     "qty": 1
    },
    {
     "jobId": "wj_retzuot",
     "qty": 1
    },
    {
     "jobId": "wj_assemble",
     "qty": 1
    }
   ]
  },
  {
   "id": "del_retzuot_Zander",
   "npcId": "Zander_house",
   "npcLabel": "Rabbi Zander",
   "jobId": "wj_retzuot",
   "itemName": "Tefillin Straps",
   "itemIcon": "🖤",
   "bubble": "📦 Need straps!",
   "requestText": "My tefillin retzuos have faded and are no longer fully black – the halacha requires black. Could you bring me a freshly dyed pair from the workshop?",
   "thanksText": "Perfect! Deep black – exactly as required. The blackness of retzuos is a halacha l'Moshe MiSinai! Thank you. Come for Shabbos, we insist!",
   "rewardXP": 45,
   "rewardCoins": 55,
   "repeatable": true,
   "cooldownMs": 120000,
   "requires": [
    {
     "jobId": "wj_retzuot",
     "qty": 2
    }
   ]
  },
  {
   "id": "del_parshiyot_goldberg",
   "npcId": "goldberg_house",
   "npcLabel": "Prof. Goldberg",
   "jobId": "wj_parshiyot",
   "itemName": "Written Parshiyos",
   "itemIcon": "📜",
   "bubble": "📦 Need parshiyos!",
   "requestText": "I'm restoring an old pair of tefillin and the parshiyos need replacing. Could you bring me a set from the workshop? A real mitzvah!",
   "thanksText": "Magnificent! Every letter is a crown. The four parshiyos contain the foundations of Jewish faith. Come for Friday night dinner – we'll discuss them!",
   "rewardXP": 80,
   "rewardCoins": 95,
   "repeatable": true,
   "cooldownMs": 210000,
   "requires": [
    {
     "jobId": "wj_parshiyot",
     "qty": 1
    },
    {
     "jobId": "wj_wool",
     "qty": 1
    }
   ]
  },
  {
   "id": "del_tzitzit_levy",
   "npcId": "levy_house",
   "npcLabel": "Mrs Levy",
   "jobId": "wj_tzitzit",
   "itemName": "Tzitzis",
   "itemIcon": "🧵",
   "bubble": "📦 Need tzitzis!",
   "requestText": "Could you bring me tzitzis for my husband? He wears through a pair every few months – such a tzaddik! Fresh hand-tied ones from the workshop, please!",
   "thanksText": "You are such a mensch! He checks his tzitzis every morning – real yirat shamayim. Come for cholent on Shabbos – I'll make extra just for you!",
   "rewardXP": 40,
   "rewardCoins": 50,
   "repeatable": true,
   "cooldownMs": 150000,
   "requires": [
    {
     "jobId": "wj_tzitzit",
     "qty": 1
    },
    {
     "jobId": "wj_wool",
     "qty": 1
    }
   ]
  },
  {
   "id": "del_batim_mizrachi",
   "npcId": "mizrachi_house",
   "npcLabel": "Mrs Mizrachi",
   "jobId": "wj_batim",
   "itemName": "Tefillin Batim",
   "itemIcon": "📦",
   "bubble": "📦 Need batim!",
   "requestText": "My nephew needs new tefillin batim – his old ones cracked. The workshop makes beautiful ones from a single piece of leather. Could you bring a pair?",
   "thanksText": "Beautiful – perfectly square black leather! My nephew will learn extra kavana now. Come for couscous on Shabbos – you MUST try my recipe!",
   "rewardXP": 55,
   "rewardCoins": 70,
   "repeatable": true,
   "cooldownMs": 180000,
   "requires": [
    {
     "jobId": "wj_batim",
     "qty": 2
    }
   ]
  },
  {
   "id": "del_wool_farmer",
   "npcId": "yosef_farmer",
   "npcLabel": "Yosef the Farmer",
   "jobId": "wj_wool",
   "itemName": "Prepared Tzitzis Wool",
   "itemIcon": "🐑",
   "bubble": "📦 Need wool!",
   "requestText": "I keep a few sheep next to the cows, and I want to donate wool for tzitzis. It has to be spun lishmah, with intent for the mitzvah. Could you prepare a batch at the workshop?",
   "thanksText": "Spun lishmah – you can feel the kedusha! This will become tzitzis worn by a bochur remembering 613 mitzvos daily. What a zechus! Take some fresh milk!",
   "rewardXP": 35,
   "rewardCoins": 40,
   "repeatable": true,
   "cooldownMs": 120000,
   "requires": [
    {
     "jobId": "wj_wool",
     "qty": 3
    }
   ]
  },
  {
   "id": "del_tefillin_nof_shul",
   "npcId": "nof_shul",
   "npcLabel": "Neighbourhood Chazan",
   "jobId": "wj_assemble",
   "itemName": "Complete Tefillin",
   "itemIcon": "✅",
   "bubble": "📦 Need tefillin!",
   "requestText": "We keep a spare pair of tefillin at the shul for guests. Ours is worn out. Could you bring a new assembled pair? A big mitzvah for the whole kehilla!",
   "thanksText": "A tremendous chesed for the whole community! Every morning someone will say a bracha on these, and part of that zechus is yours. Yasher Koach!",
   "rewardXP": 90,
   "rewardCoins": 110,
   "repeatable": true,
   "cooldownMs": 360000,
   "requires": [
    {
     "jobId": "wj_batim",
     "qty": 1
    },
    {
     "jobId": "wj_parshiyot",
     "qty": 1
    },
    {
     "jobId": "wj_retzuot",
     "qty": 1
    },
    {
     "jobId": "wj_assemble",
     "qty": 1
    },
    {
     "jobId": "wj_tzitzit",
     "qty": 1
    }
   ]
  }
 ],
 "vehicles": [
  {
   "id": "walk",
   "icon": "🚶",
   "name": "On Foot",
   "desc": "The default. Slow but free.",
   "detail": "Walking is the classic yeshiva way. The Vilna Gaon walked everywhere.",
   "price": 0,
   "speed": 2.8,
   "energyDrainMult": 1,
   "free": true
  },
  {
   "id": "unicycle",
   "icon": "🤹",
   "name": "Unicycle",
   "desc": "A circus unicycle. Faster than walking but hard to steer.",
   "detail": "One wheel, zero stability – but double the fun! Popular among adventurous bochurim.",
   "price": 180,
   "speed": 4.2,
   "energyDrainMult": 1.2,
   "flavour": "Wobbling through the Ayalon Valley on one wheel!"
  },
  {
   "id": "donkey",
   "icon": "🫏",
   "name": "Shabbos Donkey",
   "desc": "A gentle donkey. Full of character.",
   "detail": "In the times of the Gemara, donkeys were the standard transport. Beloved by all NPCs.",
   "price": 250,
   "speed": 4.8,
   "energyDrainMult": 0.9,
   "npcReactionBonus": true,
   "flavour": "Clip-clop through Shaalvim on your faithful donkey!"
  },
  {
   "id": "bicycle",
   "icon": "🚲",
   "name": "Bicycle",
   "desc": "A reliable bicycle. Great for campus.",
   "detail": "The classic yeshiva bicycle – perfect for getting from the dorm to the Beis Midrash in time for seder.",
   "price": 350,
   "speed": 5.8,
   "energyDrainMult": 0.85,
   "flavour": "Cycling through Shaalvim like a true masmid!"
  },
  {
   "id": "ebike",
   "icon": "⚡🚲",
   "name": "Electric Bike",
   "desc": "Battery-powered. Fast with minimal effort.",
   "detail": "Imported from Tel Aviv. Controversial in some circles but undeniably efficient.",
   "price": 750,
   "speed": 7.5,
   "energyDrainMult": 0.6,
   "flavour": "Zooming past everyone on the electric bike!"
  },
  {
   "id": "racing_bike",
   "icon": "🏎️",
   "name": "Racing Bicycle",
   "desc": "Professional racing bike. Extremely fast.",
   "detail": "Tour de Shaalvim champion material. The fastest non-motorised vehicle available.",
   "price": 950,
   "speed": 8.2,
   "energyDrainMult": 1.1,
   "flavour": "Racing through Shaalvim at full speed!"
  },
  {
   "id": "horse",
   "icon": "🐎",
   "name": "Arabian Horse",
   "desc": "Beautiful, fast and majestic.",
   "detail": "Riding through the Ayalon Valley – where Yehoshua stopped the sun – is a once-in-a-lifetime experience.",
   "price": 1200,
   "speed": 9,
   "energyDrainMult": 0.5,
   "flavour": "Galloping through the Ayalon Valley on horseback! 🌟"
  },
  {
   "id": "golf_cart",
   "icon": "🛺",
   "name": "Campus Golf Cart",
   "desc": "The official Shaalvim campus cart.",
   "detail": "The maintenance crew uses one of these. A sign you have truly arrived. Beeps when reversing.",
   "price": 1800,
   "speed": 10.5,
   "energyDrainMult": 0.3,
   "flavour": "Beep beep! The campus golf cart coming through!"
  }
 ],
 "sbon": [
  {
   "a": "Lighting a match",
   "f": true,
   "mel": "Mavir – Igniting Fire"
  },
  {
   "a": "Reading a book",
   "f": false
  },
  {
   "a": "Picking the bones out of fish and leaving the fish",
   "f": true,
   "mel": "Borer – Selecting"
  },
  {
   "a": "Taking a walk",
   "f": false
  },
  {
   "a": "Writing a shopping list",
   "f": true,
   "mel": "Kotev – Writing"
  },
  {
   "a": "Eating pre-cooked food",
   "f": false
  },
  {
   "a": "Turning on a light switch",
   "f": true,
   "mel": "Not done on Shabbos; poskim differ on which melacha it is"
  },
  {
   "a": "Trimming fingernails",
   "f": true,
   "mel": "Gozez – Shearing"
  },
  {
   "a": "Singing zmirot",
   "f": false
  },
  {
   "a": "Carrying keys in public (no eruv)",
   "f": true,
   "mel": "Hotza’ah – Carrying"
  },
  {
   "a": "Squeezing an orange for juice",
   "f": true,
   "mel": "Dosh – Threshing"
  },
  {
   "a": "Sleeping",
   "f": false
  },
  {
   "a": "Watering plants",
   "f": true,
   "mel": "Zorea – Sowing"
  },
  {
   "a": "Studying Torah",
   "f": false
  },
  {
   "a": "Kneading dough",
   "f": true,
   "mel": "Lash – Kneading"
  },
  {
   "a": "Davening Shacharis",
   "f": false
  },
  {
   "a": "Sewing a button on",
   "f": true,
   "mel": "Tofer – Sewing"
  },
  {
   "a": "Playing with children",
   "f": false
  },
  {
   "a": "Grinding pepper",
   "f": true,
   "mel": "Tochen – Grinding"
  },
  {
   "a": "Listening to a shiur",
   "f": false
  },
  {
   "a": "Blowing out a candle",
   "f": true,
   "mel": "Mechabeh – Extinguishing"
  }
 ],
 "sefer": [
  {
   "id": "book",
   "ic": "📗",
   "n": "New Sefer",
   "p": 15,
   "e": 0,
   "d": "+15 XP",
   "xp": 15
  },
  {
   "id": "mishnah",
   "ic": "📘",
   "n": "Pocket Mishnayos",
   "p": 9,
   "e": 0,
   "d": "+9 XP",
   "xp": 9
  },
  {
   "id": "siddur",
   "ic": "📙",
   "n": "Siddur",
   "p": 12,
   "e": 0,
   "d": "+12 XP",
   "xp": 12
  },
  {
   "id": "feather",
   "ic": "🪶",
   "n": "Quill and Ink",
   "p": 12,
   "e": 0,
   "d": "+20 XP",
   "xp": 20
  },
  {
   "id": "shas",
   "ic": "📚",
   "n": "A Full Shas",
   "p": 400,
   "e": 0,
   "d": "+250 XP",
   "xp": 250
  }
 ],
 "feeds": [
  {
   "id": "hay",
   "ic": "🌾",
   "n": "Hay",
   "days": 1,
   "xp": 10,
   "coins": 6
  },
  {
   "id": "alfalfa",
   "ic": "🌿",
   "n": "Alfalfa",
   "days": 2,
   "xp": 18,
   "coins": 13
  },
  {
   "id": "silage",
   "ic": "🌽",
   "n": "Corn silage",
   "days": 3,
   "xp": 28,
   "coins": 21
  },
  {
   "id": "mix",
   "ic": "🥣",
   "n": "Dairy mix",
   "days": 4,
   "xp": 38,
   "coins": 30
  },
  {
   "id": "calf",
   "ic": "🐄",
   "n": "Raise a calf",
   "days": 7,
   "xp": 65,
   "coins": 55
  }
 ]
};
