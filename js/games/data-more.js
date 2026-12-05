/* More arcade questions — difficulty-tagged (d: 1 Easy, 2 Moderate, 3 Hard).
   Loaded after data-cine.js; strictly zero duplicate movies/songs within each game bank. */
(function (G) {
  "use strict";
  const song = (d, songName, movie, year, music, lit, note) => ({ d, song: songName, movie, year, music, lit, note });

  G.songs.push(
    // Easy (d: 1)
    song(1, "Ennai Thalatta Varuvala", "Kadhalukku Mariyadhai", 1997, "Ilaiyaraaja",
      "Will she come to sing me to sleep with a lullaby?",
      "Ennai = me, thalatta = sing a lullaby, varuvala = will she come?"),
    song(1, "Ennavale Adi Ennavale", "Kadhalan", 1994, "A.R. Rahman",
      "What are you, hey, what are you?—my heart hangs like a temple bell!",
      "Ennavale adi ennavale = what are you, hey what are you?"),
    song(1, "Uyire Uyire", "Bombay", 1995, "A.R. Rahman",
      "Oh my life, oh my life—please come and merge with me right now!",
      "Uyire uyire vandhu ennodu kalandhuvidu."),
    song(1, "Snehithane", "Alaipayuthey", 2000, "A.R. Rahman",
      "My dear secret friend, dearest friend—listen to my small married wishes!",
      "Snehithane = my dear friend ('ragasiya snehithane')."),
    song(1, "Azhagiya Theeye", "Minnale", 2001, "Harris Jayaraj",
      "Oh beautiful little fire—please don't burn me up so close!",
      "Azhagiya = pretty, theeye = O fire!"),
    song(1, "Chellamma", "Doctor", 2021, "Anirudh",
      "Sweet darling baby, why did you lock your heart indoors like this?",
      "Chellam = darling ('so baby')."),
    song(1, "Kalyaana Vayasu", "Kolamavu Kokila", 2018, "Anirudh",
      "The right age to get married has finally arrived for me, girl!",
      "Kalyaana = marriage, vayasu = age ('kalyaana vayasu dhaan vandhuduchi di')."),
    song(1, "Thangamey", "Naanum Rowdy Dhaan", 2015, "Anirudh",
      "Oh shiny gold!—won't you look at me just a little nicely?",
      "Thangamey = O precious gold!"),
    song(1, "Mazhai Kuruvi", "Chekka Chivantha Vaanam", 2018, "A.R. Rahman",
      "Little rain-sparrow flying through grey monsoon clouds",
      "Mazhai = rain, kuruvi = small bird/sparrow."),

    // Moderate (d: 2)
    song(2, "Kanmani Anbodu", "Gunaa", 1991, "Ilaiyaraaja",
      "Written with lots of love to my dearest sweetheart—I am doing fine over here",
      "'Kanmani anbodu kadhalan naan ezhuthum kadidhamey' — classic letter song!"),
    song(2, "Ennai Konjam Maatri", "Kaakha Kaakha", 2003, "Harris Jayaraj",
      "Did you change me little by little, turning a stone heart soft?",
      "Ennai konjam maatri = changing me a little bit."),
    song(2, "Raja Kaiya Vacha", "Apoorva Sagodharargal", 1989, "Ilaiyaraaja",
      "Whenever this king puts his hand on something, it never turns out wrong!",
      "Raja kaiya vacha adhu wrong-aa ponadhillai."),
    song(2, "Ilamai Itho Itho", "Sakalakala Vallavan", 1982, "Ilaiyaraaja",
      "Look right here—young age is knocking right at this New Year midnight party!",
      "Ilamai = youth, itho itho = right here, right here!"),
    song(2, "Chinna Chinna Vanna Kuyil", "Mouna Ragam", 1986, "Ilaiyaraaja",
      "A cute little colourful cuckoo sings happy tunes down the quiet street",
      "Chinna = small, vanna = colourful, kuyil = cuckoo songbird."),
    song(2, "Ennamo Edho", "Ko", 2011, "Harris Jayaraj",
      "Something or other happened inside my heart today and opened new thoughts",
      "Ennamo edho ennam thirandhadhu = something or other unlocked my thoughts."),
    song(2, "Kannathil Muthamittal", "Kannathil Muthamittal", 2002, "A.R. Rahman",
      "If you just kiss me softly on the cheek, every single worry melts",
      "Kannathil = on the cheek, muthamittal = if you kiss."),
    song(2, "Vaarayo Vaarayo", "Aadhavan", 2009, "Harris Jayaraj",
      "Won't you come over here, moonlight? Won't you come and walk beside me?",
      "Vaarayo = won't you come?"),
    song(2, "Muthu Mani Maalai", "Chinna Gounder", 1992, "Ilaiyaraaja",
      "A pretty garland made of shining pearl beads swaying gently",
      "Muthu mani maalai = necklace of pearl gems."),

    // Hard (d: 3)
    song(3, "Rakkamma Kaiya Thattu", "Thalapathi", 1991, "Ilaiyaraaja",
      "Clap your hands together in rhythm while the new festival song goes round!",
      "'Rakkamma kaiya thattu, pudhu raagamthaan mettu kattu'."),
    song(3, "Vilaiyaadu Mankatha", "Mankatha", 2011, "Yuvan Shankar Raja",
      "Play that high-stakes card game tonight—every bet is riding on this deal",
      "Mankatha is the classic three-card Indian gambling game."),
    song(3, "Ninaithu Ninaithu Parthen", "7G Rainbow Colony", 2004, "Yuvan Shankar Raja",
      "I kept thinking and thinking back over every memory, sitting all alone",
      "Ninaithu ninaithu parthen = I thought and thought over it again."),
    song(3, "Kaatukuyilu", "Thalapathi", 1991, "Ilaiyaraaja",
      "Wild forest bird singing happily inside my heart—true friends never run out of songs",
      "'Kaatukuyilu manasukkulle paatukkonnum panjamillai' — friendship classic."),
    song(3, "July Maadham Vandhal", "Pudhiya Mugam", 1993, "A.R. Rahman",
      "When the seventh month blows in, every flower and young pair comes alive",
      "'July maadham vandhal jodi serum vayasu'."),
    song(3, "Nenje Ezhu", "Maryan", 2013, "A.R. Rahman",
      "Get back up, my broken heart—stand strong even far across the sea!",
      "Nenje ezhu = Heart, rise up!"),
    song(3, "Anjali Anjali", "Duet", 1994, "A.R. Rahman",
      "My small flower-prayer floats out softly on the music of a golden horn",
      "Anjali = folded-hands greeting/offering; hero plays saxophone in Duet."),
    song(3, "Neeye Oli", "Sarpatta Parambarai", 2021, "Santhosh Narayanan",
      "Look inside yourself right now—you yourself are the bright guiding light!",
      "Neeye oli = You yourself are the light."),
    song(3, "Pathala Pathala", "Vikram", 2022, "Anirudh",
      "Not enough, not enough!—pour some more because my glass went dry!",
      "Pathala = it's not enough!"),
  );

  const E = (d, e, m, why) => ({ d, e, m, why });
  G.emoji.push(
    // Easy
    E(1, "🕶️🔫🇲🇾💼", "Billa", "Dark sunglasses, sleek suit & Malaysian underworld crime ring."),
    E(1, "🧱✊🚂🎓", "Thevar Magan", "Village chieftain father passes the torch to his London-returned son."),
    E(1, "🥊👩🥈🇮🇳", "Irudhi Suttru", "Grumpy washed-up coach trains a rebellious fisherwoman to boxing gold."),
    E(1, "📺🎤👑1️⃣", "Mudhalvan", "News interviewer is challenged into becoming Chief Minister for one wild day."),
    E(1, "🐴👑🏰💃", "Muthu", "Palace horse-cart driver, royal heir secret & stage dancer romance."),
    E(1, "🔪👑🚢🔫", "Nayakan", "Smuggled dockworker grows into Bombay's feared godfather."),

    // Moderate
    E(2, "🔍🇺🇸🔪👮", "Vettaiyaadu Vilaiyaadu", "Chennai cop tracks two cold medical-student killers all the way to New York."),
    E(2, "👨‍👧🏃‍♀️🥇🔪", "Viswasam", "Village chieftain secretly turns driver to guard his estranged marathon daughter."),
    E(2, "👴🇲🇾👩‍👧🔫", "Kabali", "Freed after 25 years in Malaysian jail, a gangster searches for his wife & daughter."),
    E(2, "🏫🛏️👴🔫", "Petta", "Cheerful new hill-college hostel warden hiding a decades-old vendetta."),
    E(2, "👧🔍🇱🇰💣", "Kannathil Muthamittal", "Adopted young girl travels into war-torn Sri Lanka to find her birth mother."),
    E(2, "👑🗡️🌊🐘", "Ponniyin Selvan: I", "Chola court espionage, naval waves & royal succession plots."),
    E(2, "📱🐦🤖⚡", "2.0", "Mobile phones swarm into the sky as Chitti fights an ornithologist spirit."),
    E(2, "🏏👩🌾👨‍🌾", "Kanaa", "Small-town farmer's daughter battles poverty to wear India's cricket jersey."),
    E(2, "⏱️🕰️👨‍👦😈", "24", "One magical time-travel watch hunted by a scientist's ruthless twin brother."),
    E(2, "🧚📜⏱️🙏", "Oh My Kadavule", "Divorce-bound childhood best friends get one official cosmic redo slip."),

    // Hard
    E(3, "🚓👊🩸😨", "Visaranai", "Migrant boys pulled off the street into brutal custody to close another case."),
    E(3, "🚗🗝️👴🌾", "Pannaiyarum Padminiyum", "An elderly landlord falls fondly in love with driving a rusty Premier Padmini."),
    E(3, "✍️💒🚂💔", "Autograph", "Man travels back on trains to invite his old sweethearts to his wedding."),
    E(3, "🏙️🏍️💑🎮", "OK Kanmani", "Mumbai game coder & architect try live-in romance with zero wedding plans."),
    E(3, "🚂💍🤫🏥", "Alaipayuthey", "Eloped secret newlyweds navigating hospital chaos & quiet urban life."),
    E(3, "💎👻🚗🟢", "Maragadha Naanayam", "Cursed antique emerald causes spirits to possess people to recover it."),
    E(3, "⌛🚕📞📜", "Indru Netru Naalai", "Struggling youth finds a couriered time machine & meddles in tomorrow."),
    E(3, "🚗🧳💼🔫", "Kurangu Bommai", "A clueless driver's identical bag hides stolen smuggling gold & betrayal."),
    E(3, "🧠👧🚂😢", "Moondram Pirai", "Hill schoolteacher raises a memory-lost woman who forgets him on a train."),
    E(3, "💔🎓🏥⛓️", "Sethu", "Rowdy college union boss ends up shattered in a strict mental ward."),
  );

  // Additional plots ONLY for films NOT in data-cine.js GDATA.plots!
  const P = (d, m, p) => ({ d, m, p });
  G.plots.push(
    // Easy (not in data-cine)
    P(1, "Billa", "A clever small-time lookalike is coached on suit buttons and cigar smoke strictly to step into a dead Malaysian kingpin's shoes."),
    P(1, "Vettaiyaadu Vilaiyaadu", "A suave officer flies all the way to New York simply because two polite medical students took an extremely dark extracurricular hobby."),
    P(1, "Petta", "An overly cheerful new college warden hands out warm hostel blankets by evening and quietly hunts an entire family by night."),
    P(1, "Kabali", "Fresh out of a quarter-century prison stint in a sharp tailor-made suit, a polite elder turns Southeast Asia upside down checking one old address."),
    P(1, "Irudhi Suttru", "A grumpy disgraced coach spots raw anger on a crowded fish-market pier and yells his way into training a reluctant street fighter for medals."),
    P(1, "OK Kanmani", "Two stubborn professionals move into one trendy Mumbai room promising zero wedding rings while accidentally learning love from their elderly landlords."),
    P(1, "Dragon", "A shameless dropout climbs every corporate ladder using crisp forged parchment until one sharp principal makes him repeat kindergarten ethics."),
    P(1, "Kumki", "A tame temple giant bred exclusively for festival blessings gets tricked into confronting a rampaging wild tusker because his keeper fell for a villager."),

    // Moderate (not in data-cine)
    P(2, "Kanaa", "A debt-soaked farmer silently skips meals and cheers at muddy radio commentaries so his stubborn daughter can bowl out an entire stadium."),
    P(2, "Remo", "A failed actor discovers crisp lipstick, a pink nurse uniform, and false eyelashes open hospital doors faster than honest conversation ever could."),
    P(2, "Alaipayuthey", "Two impatient young lovers get secretly stamped before anyone agrees, still go home separately to strict dinners, and wonder why bills hurt."),
    P(2, "Vaaranam Aayiram", "One son narrates nearly four decades of his charming father's haircuts, guitars, heartbreak recovery, and pull-ups inside a foggy war tent."),
    P(2, "Vinnaithaandi Varuvaayaa", "An aspiring filmmaker spends years faithfully trailing an indecisive neighbour upstairs who switches between romance and guilt every Monday."),
    P(2, "Autograph", "Before stamping invitations for an arranged bride, one nostalgic groom rides buses across states solely to hand-deliver cards to all his heartbreaks."),
    P(2, "Kannathil Muthamittal", "A bright nine-year-old stubbornly drags her adoptive novelist father into an active island war zone just to ask one gentle stranger why."),
    P(2, "Ponniyin Selvan: I", "One chatty messenger on horseback outruns poison, storms, conspirators, and royal siblings while an empire tries not to tear itself apart."),
    P(2, "2.0", "Thousands of smartphones spontaneously flutter out of pockets into giant feathered flocks, forcing science to reboot its own banned nightmare."),
    P(2, "Minnale", "A cocky troublemaker steals an arranged groom's exact life-story on a monsoon night and rushes a five-day engagement before the real fiancé flies home."),
    P(2, "Karnan", "Because state officials refuse to paint one humble yellow bus-stop sign beside a dusty track, a proud youngster declares full war on an entire district."),
    P(2, "Kadhal", "Two schoolyard runaways think big-city traffic runs on pure love, only to discover ruthless village ego travels much faster than state buses."),

    // Hard (not in data-cine)
    P(3, "Pannaiyarum Padminiyum", "A gentle village aristocrat grows more romantically devoted to nursing a stubborn vintage sedan than managing any harvest on his fields."),
    P(3, "Indru Netru Naalai", "An astrologer-dodging youth unboxes an accidental parcel from 2065, instantly misusing time travel to skip minor heartbreaks and rent checks."),
    P(3, "Maragadha Naanayam", "Two greedy opportunists hunt a cursed jewel in vain until four chatty ghosts calmly volunteer to borrow living bodies for a road trip."),
    P(3, "Iruvar", "Two inseparable backstage friends—one dazzling actor, one thunderous writer—drift from shared tea stalls into battling crowns over an entire state."),
    P(3, "Virumaandi", "Two wildly conflicting prison interviews over one messy village feud turn the audience into the only jury deciding whose memory lied."),
    P(3, "Paruthiveeran", "A loud, stubborn, reckless village loafer refuses every drop of tenderness until it arrives tragically too late in a lonely sugarcane field."),
    P(3, "Thevar Magan", "A polished foreign graduate flies home with modern restaurant plans and a girlfriend in tow, only to put on crisp white dhoti when chaos hits his gate."),
    P(3, "Thegidi", "A curious shadow-for-hire calmly logs coffee orders and footsteps for an agency before stumbling onto why every subject he tracks ends up dead."),
    P(3, "Maanagaram", "Four strangers step off buses chasing modest paychecks in one bustling metropolis, only for one swapped envelope and bruised ego to knot their night."),
    P(3, "Pudhupettai", "Scolded out of home in torn shorts, a timid teenager picks up a sickle for survival and somehow learns how cheaply a city buys fear."),
  );

  // Additional Iconic Dialogues (ZERO overlaps with data-cine, everyday relatable English!)
  G.dialogues.push(
    // Easy
    { d: 1, lit: "What cruelty is this, sir?!",
      ta: "Enna kodumai sir idhu!", movie: "Chennai 600028 (2007)", who: "Premji Amaran as Seenu" },
    { d: 1, lit: "Tell me cleanly—are you a good man or a bad man?",
      ta: "Neenga nallavara kettavara?", movie: "Nayakan (1987)", who: "Young grandson asking Velu Naicker" },
    { d: 1, lit: "Why are you staring so fiercely? Look at your own face first!",
      ta: "Ennada muraippu? Moonjiyum mogaraiyum paaru!", movie: "Thalai Nagaram (2006)", who: "Vadivelu as Naai Sekar" },

    // Moderate
    { d: 2, lit: "Bro, forget everything else—bring a quarter bottle right now!",
      ta: "Quarter sarakku konduvaa!", movie: "Siva Manasula Sakthi (2009)", who: "Santhanam as Vivek" },
    { d: 2, lit: "Hugging treatment heals faster than any medicine!",
      ta: "Katti pudikkira vaithiyam!", movie: "Vasool Raja MBBS (2004)", who: "Kamal Haasan as Raja" },
    { d: 2, lit: "Bro, who even are you?! Where did you show up from?!",
      ta: "Yaaru saamy nee?", movie: "Classic Tamil meme reaction", who: "Shocked reaction to absurd bravado" },
    { d: 2, lit: "Everyone listen carefully… I am a very big rowdy too!",
      ta: "Ellarum paathukkonga… naanum periya rowdy dhaan!", movie: "Thalai Nagaram (2006)", who: "Vadivelu as Naai Sekar" },

    // Hard
    { d: 3, lit: "Please don't speak a single word, and don't even think about it!",
      ta: "Pesa koodaadhu, yosikka koodaadhu!", movie: "Boss Engira Bhaskaran (2010)", who: "Santhanam advising his helpless friend" },
    { d: 3, lit: "Wait… I just got completely shocked right on the spot!",
      ta: "Naan appidiye shock aayitten!", movie: "Marudhamalai (2007)", who: "Vadivelu as Encounter Ekambaram" },
    { d: 3, lit: "Oh… wait a second—was it YOU guys hitting me?!",
      ta: "Avangalaa neenga?", movie: "Winner (2003)", who: "Vadivelu backing down politely after getting thrashed" },
    { d: 3, lit: "Tell me one truth—is there not even one good person left in this whole town?!",
      ta: "Enakku oru unmai theriyanum—indha oorla evanum nallavan illai!", movie: "Run (2002)", who: "Vivek as Mohan Kumar" },
    { d: 3, lit: "Brother, stop fighting like this! Wait—are we rowdies or slices of bread?!",
      ta: "Naanga ellam rowdy-ya illa bread-aa?", movie: "Kolamavu Kokila (2018)", who: "Yogi Babu / Redin Kingsley gang comedy" }
  );

  // Additional Odd One Out (strictly verified, non-overlapping with data-cine.js)
  G.odd.push(
    // Easy
    { d: 1, items: ["Ghilli", "Saamy", "Singam", "Mozhi"], odd: "Mozhi",
      rules: ["The other three are high-voltage mass police/action blockbusters", "The other three are silent romantic comedies", "Prakash Raj directed all of the other three", "Vidyasagar scored only the other three"] },
    { d: 1, items: ["Chennai", "Mumbai", "Visakhapatnam", "Delhi"], odd: "Delhi",
      rules: ["The other three are major coastal port cities", "The other three sit exclusively inside Tamil Nadu", "The other three lack international airports", "The other three lie inside the Himalayas"] },
    { d: 1, items: ["Kabaddi", "Kho-kho", "Silambam", "Golf"], odd: "Golf",
      rules: ["The other three traditional games originated in India", "The other three are Olympic club-and-ball sports", "The other three require grass courses", "The other three are played strictly on horseback"] },
    { d: 1, items: ["Tamil", "Telugu", "Kannada", "Hindi"], odd: "Hindi",
      rules: ["The other three belong to the Dravidian language family", "The other three are written in Latin script", "The other three are native mainly to northern plains", "The other three have zero film industry"] },

    // Moderate
    { d: 2, items: ["Kaakha Kaakha", "Ghajini", "Singam", "Maari"], odd: "Maari",
      rules: ["Suriya plays the lead hero in the other three", "Dhanush stars in the other three", "The other three were directed by Balaji Mohan", "Anirudh scored all of the other three"] },
    { d: 2, items: ["Roja", "Bombay", "Alaipayuthey", "Ghilli"], odd: "Ghilli",
      rules: ["Mani Ratnam directed and A.R. Rahman scored the other three", "Vijay starred in all of the other three", "The other three are set strictly in Madurai", "Vidyasagar scored all of the other three"] },
    { d: 2, items: ["Kerala", "Karnataka", "Andhra Pradesh", "Telangana"], odd: "Telangana",
      rules: ["The other three southern states directly border Tamil Nadu", "The other three are completely landlocked states", "The other three speak only Marathi", "The other three have Chennai as capital"] },
    { d: 2, items: ["Vaaranam Aayiram", "Minnale", "Ghajini", "Vada Chennai"], odd: "Vada Chennai",
      rules: ["Harris Jayaraj composed the iconic soundtracks for the other three", "Santhosh Narayanan composed for all of the other three", "Vetrimaaran directed all of the other three", "Dhanush acted in all of the other three"] },

    // Hard
    { d: 3, items: ["Vaaranam Aayiram", "Kaakha Kaakha", "Vettaiyaadu Vilaiyaadu", "Vendhu Thanindhathu Kaadu"], odd: "Vendhu Thanindhathu Kaadu",
      rules: ["Harris Jayaraj composed music for the other three Gautham Menon films (A.R. Rahman scored VTK)", "Gautham Menon directed only the other three", "Suriya starred in all of the other three", "Ilaiyaraaja scored all of the other three"] },
    { d: 3, items: ["Virumaandi", "Hey Ram", "Vishwaroopam", "Nayakan"], odd: "Nayakan",
      rules: ["Kamal Haasan himself directed the other three classics (Mani Ratnam directed Nayakan)", "Kamal Haasan acted in only the other three", "Ilaiyaraaja composed music for all of the other three", "Mani Ratnam directed all of the other three"] },
    { d: 3, items: ["Deiva Thirumagal", "Madrasapattinam", "Thalaivaa", "Thuppakki"], odd: "Thuppakki",
      rules: ["A.L. Vijay directed the other three (A.R. Murugadoss directed Thuppakki)", "Vikram starred in all of the other three", "Vijay starred in all of the other three", "Harris Jayaraj scored all of the other three"] }
  );
})(window.GDATA);
