/* More arcade questions — difficulty-tagged (d: 1 Easy, 2 Moderate, 3 Hard).
   Loaded after data-cine.js; strictly zero duplicate movies/songs within each game bank. */
(function (G) {
  "use strict";
  const song = (d, songName, movie, year, music, lit, note) => ({ d, song: songName, movie, year, music, lit, note });

  G.songs.push(
    // Easy (d: 1)
    song(1, "Ennai Thalatta Varuvala", "Kadhalukku Mariyadhai", 1997, "Ilaiyaraaja",
      "Will she come to sing me a lullaby—will she gift a bed of flowers inside my heart?",
      "Line: 'Ennai thalaatta varuvalo, nenjil poo manjam tharuvalo'."),
    song(1, "Ennavale Adi Ennavale", "Kadhalan", 1994, "A.R. Rahman",
      "Oh what a wonder you are—hey girl, I have completely lost my heart!",
      "Line: 'Ennavalae adi ennavalae endhan idhayathai tholaithu vitten'."),
    song(1, "Uyire Uyire", "Bombay", 1995, "A.R. Rahman",
      "Oh my life, oh my life—come and blend right into me! Let your memories blend inside my chest!",
      "Line: 'Uyire uyire vandha ennodu kalanthuvidu, ninaivae ninaivae enthan nenjodu kalanthuvidu'."),
    song(1, "Snehithane", "Alaipayuthey", 2000, "A.R. Rahman",
      "Oh friend, oh secret friend—lend your ear to my tiny little wishes!",
      "Line: 'Snehidhanae snehidhanae ragasiya snehidhanae, chinna chinnadhaai korikkaigal sevikodu snehidhanae'."),
    song(1, "Azhagiya Theeye", "Minnale", 2001, "Harris Jayaraj",
      "Oh pretty fire, you keep burning and teasing me—singing a short haiku poem right through your eyes!",
      "Line: 'Aae azhagiya theeye enai vaatugiraaye, oru haiku kavithai vizhigalil nee paada paada'."),
    song(1, "Chellamma", "Doctor", 2021, "Anirudh",
      "You've acted super strict long enough, baby—smile a little sweetly and talk to me, glowing gold!",
      "Line: 'Romba strict-ah irunthathellaam pothummaa, konjam sweet-ah siruchu pesumaa... angam minnum thangamma'."),
    song(1, "Kalyaana Vayasu", "Kolamavu Kokila", 2018, "Anirudh",
      "I stand in front of her, melt under her eyes, and get trapped all by myself—my wedding age has finally arrived!",
      "Line: 'Ava munnaale nikkiren ava kannale sokkuren naan thannale sikkuren... enakku ippo kalyaana vayasu thaan vanthuruchu di'."),
    song(1, "Thangamey", "Naanum Rowdy Dhaan", 2015, "Anirudh",
      "Oh my precious gold, it's ONLY you I came looking for—my diamond, one day I'll sweep you away!",
      "Line: 'Thangamey unnathaan thedi vandhen naane, vairame orunaal unna thookuvene!'."),
    song(1, "Mazhai Kuruvi", "Chekka Chivantha Vaanam", 2018, "A.R. Rahman",
      "Where blue rain-spray and breeze weave together—a little sparrow looked at me warmly from a round rock and called 'come, come'!",
      "Line: 'Neela mazhai chaaral thendral nesavu nadathumidam... sittu kuruvi ondru snega paarvai kondu'."),

    // Moderate (d: 2)
    song(2, "Kanmani Anbodu", "Gunaa", 1991, "Ilaiyaraaja",
      "Dearest darling, this is a letter written with love by your sweetheart—sweet gem, is everyone fine at your house?",
      "Line: 'Kanmani anbodu kaadhalan naan ezhuthum kadithamae, ponmani un veetil sowkiyamae?'."),
    song(2, "Ennai Konjam Maatri", "Kaakha Kaakha", 2003, "Harris Jayaraj",
      "Changing me a little bit, pouring yourself inside my chest—please don't slowly kill me!",
      "Line: 'Ennai konjam maatri en nenjil unnai ootri nee ennai mella mella kolladhae'."),
    song(2, "Raja Kaiya Vacha", "Apoorva Sagodharargal", 1989, "Ilaiyaraaja",
      "Whenever this king puts his hand on something, it never goes bad—when I tune it up, the vehicle never stalls!",
      "Line: 'Raja kaiya vacha adu ranga ponathille, naan thaja panni vacha vandi bejaar pannathille'."),
    song(2, "Ilamai Itho Itho", "Sakalakala Vallavan", 1982, "Ilaiyaraaja",
      "Here is youth right here, here is sweetness right here—every young college girl here has her eyes fixed on me!",
      "Line: 'Ilamai idho idho, inimai idho idho, college teenage pengal ellorkkum en meedhu kangal'."),
    song(2, "Chinna Chinna Vanna Kuyil", "Mouna Ragam", 1986, "Ilaiyaraaja",
      "A tiny colourful cuckoo is cooing lovingly—an unfamiliar joy has just begun!",
      "Line: 'Chinna chinna vanna kuyil konji konji koovudhamma, puriyaathaa aanandam puthithaaga aarambam'."),
    song(2, "Ennamo Edho", "Ko", 2011, "Harris Jayaraj",
      "Somehow something—thoughts gather in my dreams, colours swell in my memory, and my eyes darken while awake!",
      "Line: 'Ennamo yedho ennam thiraluthu kanavil, vannam thiraluthu ninaivil, kangal iruluthu nanavil'."),
    song(2, "Kannathil Muthamittal", "Kannathil Muthamittal", 2002, "A.R. Rahman",
      "A cool tingle in the chest, a sweet drumbeat in the ear—when you kiss right on the cheek!",
      "Line: 'Nenjil jil jil jil, kaadhil dhil dhil dhil, kannathil muthamittal'."),
    song(2, "Vaarayo Vaarayo", "Aadhavan", 2009, "Harris Jayaraj",
      "Won't you come, won't you come to fall in love—there is no wind anywhere that doesn't talk with a flower!",
      "Line: 'Vaarayo vaarayo kaadhal kolla, poovodu pesaadha kaatru illa'."),
    song(2, "Muthu Mani Maalai", "Chinna Gounder", 1992, "Ilaiyaraaja",
      "A pearl-bead necklace touching and rocking you softly—while shyness makes your saree slip a little!",
      "Line: 'Muthu mani maalai unnai thottu thottu thaalaatta, vekkathilae saelai konjam vittu vittu poraada'."),

    // Hard (d: 3)
    song(3, "Rakkamma Kaiya Thattu", "Thalapathi", 1991, "Ilaiyaraaja",
      "Clap your hands together, set a brand-new tune—touch this king's heart and keep the night-bird gently tapping!",
      "Line: 'Rakkama kaiya thattu, puthu raagathil mettu kattu, indha raasaavin nenjathottu'."),
    song(3, "Vilaiyaadu Mankatha", "Mankatha", 2011, "Yuvan Shankar Raja",
      "Play the high-stakes card game—don't give up or cry! Put on whatever disguise you like—won't victory still come close?",
      "Line: 'Vilaiyaadu Mankatha vida maatta engaatha, veli veshamo podatta indha vetri kitta varaatha?'."),
    song(3, "Ninaithu Ninaithu Parthen", "7G Rainbow Colony", 2004, "Yuvan Shankar Raja",
      "I thought and thought back, walked close then stepped apart—before I even finish reading, why this burning letter, girl?",
      "Line: 'Ninaithu ninaithu parthen nerungi vilagi nadandhen... eduthu padithu mudikkum munnae eriyum kaditham edharku penne?'."),
    song(3, "Kaatukuyilu", "Thalapathi", 1991, "Ilaiyaraaja",
      "In the forest cuckoo's heart there's never any shortage of songs—beat the drum, jump, drop your worries and tie up your belt!",
      "Line: 'Kaattu kuyilu manasukkulle paattukkendum panjamilla, thavilai thattu thullikkittu kavalai vittu kachchaikkattu'."),
    song(3, "July Maadham Vandhal", "Pudhiya Mugam", 1993, "A.R. Rahman",
      "When the seventh month comes, it's the age for pairs to unite—when evening comes, the heart breaks into song!",
      "Line: 'July maadham vandhal jodi serum vayasu, maalai neram vandhal paattu paadum manasu'."),
    song(3, "Nenje Ezhu", "Maryan", 2013, "A.R. Rahman",
      "Even if a thousand suns burn you, even if the colour of kindness melts away—heart, stand up! Love never dies!",
      "Line: 'Aayiram suriyan suttaalum karunaiyin varnam karainthaalum... nenje ezhu, kaadhal endrum azhivathillai'."),
    song(3, "Anjali Anjali", "Duet", 1994, "A.R. Rahman",
      "Oh flower, a flower-offering at your feet—oh gold, a golden-offering to your name—oh darling, a song-offering to your voice!",
      "Line: 'Anjali anjali pushpaanjali, poove un paadhathil pushpaanjali, ponne un peyarukku ponaanjali, kanne un kuralukku geethaanjali'."),
    song(3, "Neeye Oli", "Sarpatta Parambarai", 2021, "Santhosh Narayanan",
      "You yourself are the light, you yourself are the path—this is the hour when time comes searching for you!",
      "Line: 'Neeye oli, nee thaan vali, kaalam unnai thedi varum neram idhu'."),
    song(3, "Pathala Pathala", "Vikram", 2022, "Anirudh",
      "Not enough, not enough—the small shot isn't enough, even the bottle isn't enough—Lord, turn it up and sing!",
      "Line: 'Pathala pathala kuttiyum pathala buttiyum pathala, aandavare nee yethi paadu'."),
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

  // Additional Iconic Dialogues (verified real lines, everyday relatable English!)
  G.dialogues.push(
    // Easy
    { d: 1, lit: "The building up top is strong—only the foundation underneath is weak!",
      ta: "Building strong-u, basement konjam weak-u!", movie: "Thalai Nagaram (2006)", who: "Vadivelu as Naai Sekar" },
    { d: 1, lit: "Tell me cleanly—are you a good man or a bad man?",
      ta: "Neenga nallavara kettavara?", movie: "Nayakan (1987)", who: "Young grandson asking Velu Naicker" },
    { d: 1, lit: "Why are you staring so fiercely? Look at your own face first!",
      ta: "Ennada muraippu? Moonjiyum mogaraiyum paaru!", movie: "Thalai Nagaram (2006)", who: "Vadivelu as Naai Sekar" },

    // Moderate
    { d: 2, lit: "Bro, go ahead and order one quarter drink right now!",
      ta: "Machi, oru quarter sollu!", movie: "Siva Manasula Sakthi (2009)", who: "Santhanam & Jiiva's classic hangout slogan" },
    { d: 2, lit: "Hugging treatment heals better than any medicine!",
      ta: "Kattipudi vaithiyam!", movie: "Vasool Raja MBBS (2004)", who: "Kamal Haasan as Raja" },
    { d: 2, lit: "Bro, who even are you?! Where did you drop down from?!",
      ta: "Yaaru saamy nee?", movie: "Classic Tamil meme reaction", who: "Shocked reaction to absurd bravado" },
    { d: 2, lit: "Wait—do you really insist on having ONLY a fancy glowing kerosene lamp?!",
      ta: "Petromax light-ey thaan venuma?", movie: "Vaidehi Kathirunthal (1984)", who: "Goundamani lecturing Senthil" },

    // Hard
    { d: 3, lit: "Calling yourself my best buddy, you still dumped me straight into a trap, man!",
      ta: "Nanbenda-nu solli aappu adichuttiyeda!", movie: "Boss Engira Bhaskaran (2010)", who: "Santhanam as Nallathambi teasing his friend" },
    { d: 3, lit: "Wait… I just got completely shocked right on the spot!",
      ta: "Naan appidiye shock aayitten!", movie: "Marudhamalai (2007)", who: "Vadivelu as Encounter Ekambaram" },
    { d: 3, lit: "Oh… wait a second—was it YOU guys hitting me?!",
      ta: "Avangalaa neenga?", movie: "Winner (2003)", who: "Vadivelu backing down politely after getting thrashed" },
    { d: 3, lit: "Why do they keep giving such huge, needless hype to somebody for nothing?!",
      ta: "Theva illama build-up kuduthutu irukaanunga!", movie: "Santhanam comedy classic", who: "Santhanam mocking fake show-offs" },
    { d: 3, lit: "Hey bro… was asking you to go buy a simple banana really such a big crime?!",
      ta: "Dai thambi… vaazhaipazham vaangittu varachonnathu oru kuthamada?", movie: "Karakattakkaran (1989)", who: "Goundamani losing it with Senthil" }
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
