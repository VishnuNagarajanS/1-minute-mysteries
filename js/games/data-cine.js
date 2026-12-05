/* Kollywood & trivia content for the Games arcade.
   Everything here is plain data — add rows to grow any game. */
window.GDATA = window.GDATA || {};

/* 1 · Song titles translated literally (titles only, no lyrics). */
GDATA.songs = [
  { song: "Vaseegara", movie: "Minnale", year: 2001, music: "Harris Jayaraj", lit: "O Enchanter!", hint: "A dreamy love song: she pleads to be held close on a rainy day." },
  { song: "Munbe Vaa", movie: "Sillunu Oru Kaadhal", year: 2006, music: "A.R. Rahman", lit: "Come Before Me", hint: "A slow, devotional-sounding love song with a wedding-ritual feel." },
  { song: "Megham Karukatha", movie: "Thiruchitrambalam", year: 2022, music: "Anirudh", lit: "Won't the Cloud Turn Dark?", hint: "A breezy song about falling for someone you've known forever." },
  { song: "Otha Sollaala", movie: "Aadukalam", year: 2011, music: "G.V. Prakash", lit: "With Just One Word", hint: "A rooster-fighter dances wildly after one word from his crush." },
  { song: "Nenjukkul Peidhidum", movie: "Vaaranam Aayiram", year: 2008, music: "Harris Jayaraj", lit: "It Rains Inside My Heart", hint: "Love at first sight on a train, then a whole trip to America." },
  { song: "Suttum Vizhi Chudare", movie: "Ghajini", year: 2005, music: "Harris Jayaraj", lit: "O Flame of the Scorching Eye", hint: "A rich man pretends to be ordinary to win over a cheerful model." },
  { song: "Why This Kolaveri Di", movie: "3", year: 2012, music: "Anirudh", lit: "Why This Murderous Rage, Girl?", hint: "A heartbroken man's 'soup song' in Tanglish that broke the internet." },
  { song: "Vaathi Coming", movie: "Master", year: 2021, music: "Anirudh", lit: "The Teacher Is Arriving", hint: "A drunk professor's mass entry dance in a college campus." },
  { song: "Arabic Kuthu", movie: "Beast", year: 2022, music: "Anirudh", lit: "Arabian Punch-Dance", hint: "A Middle-Eastern-flavoured dance number with the 'Halamithi Habibo' hook." },
  { song: "Ennavale Adi Ennavale", movie: "Kadhalan", year: 1994, music: "A.R. Rahman", lit: "What Are You, Hey, What Are You?", hint: "A tongue-tied lover can't get words out in front of the governor's daughter." },
  { song: "Chinna Chinna Aasai", movie: "Roja", year: 1992, music: "A.R. Rahman", lit: "Tiny Tiny Desires", hint: "A village girl lists her little wishes while running through fields." },
  { song: "Uyire Uyire", movie: "Bombay", year: 1995, music: "A.R. Rahman", lit: "O Life, O Life", hint: "A heartbreaking reunion song by the sea fort, with lovers apart." },
  { song: "Pachai Nirame", movie: "Alaipayuthey", year: 2000, music: "A.R. Rahman", lit: "O Green Colour", hint: "A song that walks through colours — green, white, red — of love." },
  { song: "Snehithane", movie: "Alaipayuthey", year: 2000, music: "A.R. Rahman", lit: "O Friend", hint: "A secretly married wife sings softly about small married-life wishes." },
  { song: "Kaadhal Sadugudu", movie: "Alaipayuthey", year: 2000, music: "A.R. Rahman", lit: "Love Kabaddi", hint: "Love compared to a playground game of tag and holding breath." },
  { song: "Kannathil Muthamittal", movie: "Kannathil Muthamittal", year: 2002, music: "A.R. Rahman", lit: "If You Kiss Me on the Cheek", hint: "An adopted girl's journey to find her birth mother in Sri Lanka." },
  { song: "Ennai Konjam Maatri", movie: "Kaakha Kaakha", year: 2003, music: "Harris Jayaraj", lit: "Change Me a Little", hint: "A hardened cop slowly softens for a schoolteacher." },
  { song: "Uyirin Uyire", movie: "Kaakha Kaakha", year: 2003, music: "Harris Jayaraj", lit: "O Life of My Life", hint: "A beach-and-bike love montage before tragedy strikes." },
  { song: "Mannipaaya", movie: "Vinnaithaandi Varuvaayaa", year: 2010, music: "A.R. Rahman", lit: "Will You Forgive Me?", hint: "An apology song across a boat ride in Kerala backwaters." },
  { song: "Kannazhaga", movie: "3", year: 2012, music: "Anirudh", lit: "O Beautiful Eyes", hint: "A soft duet from the same album as a viral 'soup song'." },
  { song: "Enna Solla Pogirai", movie: "Kandukondain Kandukondain", year: 2000, music: "A.R. Rahman", lit: "What Are You Going to Say?", hint: "A man waits anxiously for an answer to his proposal." },
  { song: "Rakkamma Kaiya Thattu", movie: "Thalapathi", year: 1991, music: "Ilaiyaraaja", lit: "Rakkamma, Clap Your Hands", hint: "A folk-style celebration in a Mahabharata-inspired gangster film." },
  { song: "Sundari Kannal Oru Sethi", movie: "Thalapathi", year: 1991, music: "Ilaiyaraaja", lit: "Sundari, a Message by the Eyes", hint: "Two lovers talk through glances, set to a war-drum rhythm." },
  { song: "Ilaya Nila", movie: "Payanangal Mudivathillai", year: 1982, music: "Ilaiyaraaja", lit: "Young Moon", hint: "A guitar-driven evergreen sung on a terrace by a struggling singer." },
  { song: "Thalli Pogathey", movie: "Achcham Yenbadhu Madamaiyada", year: 2016, music: "A.R. Rahman", lit: "Don't Drift Away", hint: "A road-trip romance song before everything goes wrong." },
  { song: "Usure Pogudhey", movie: "Raavanan", year: 2010, music: "A.R. Rahman", lit: "My Life Is Slipping Away", hint: "A forest outlaw falls for the woman he kidnapped." },
  { song: "Aalaporan Thamizhan", movie: "Mersal", year: 2017, music: "A.R. Rahman", lit: "The Tamilian Is Going to Rule", hint: "A proud anthem about Tamil identity at a village festival." },
  { song: "Vennilave Vennilave", movie: "Minsara Kanavu", year: 1997, music: "A.R. Rahman", lit: "O White Moon", hint: "A moonlit duet that won national awards for its singers." },
  { song: "Ottagathai Kattiko", movie: "Gentleman", year: 1993, music: "A.R. Rahman", lit: "Tie Up the Camel", hint: "A desert-themed dance number in a Robin Hood thriller." },
  { song: "Appadi Podu", movie: "Ghilli", year: 2004, music: "Vidyasagar", lit: "Hit It Like That", hint: "A kabaddi player's swaggering street dance." },
  { song: "Selfie Pulla", movie: "Kaththi", year: 2014, music: "Anirudh", lit: "Selfie Girl", hint: "A con man flirts with a girl obsessed with taking pictures." },
  { song: "Kannaana Kanne", movie: "Viswasam", year: 2019, music: "D. Imman", lit: "O My Precious Eye", hint: "A father's lullaby-like song for the daughter he can't be with." },
  { song: "Maruvaarthai", movie: "Enai Noki Paayum Thota", year: 2019, music: "Darbuka Siva", lit: "A Word in Reply", hint: "A song released years before its film finally arrived." },
  { song: "Mazhai Kuruvi", movie: "Chekka Chivantha Vaanam", year: 2018, music: "A.R. Rahman", lit: "Rain Sparrow", hint: "A soothing nature song in a gangster brothers' war film." },
  { song: "Kaadhale Kaadhale", movie: "96", year: 2018, music: "Govind Vasantha", lit: "O Love, O Love", hint: "School sweethearts meet decades later at a reunion." },
  { song: "Ennodu Nee Irundhaal", movie: "I", year: 2015, music: "A.R. Rahman", lit: "If You Are With Me", hint: "A disfigured bodybuilder remembers the model he loved." },
  { song: "Nenje Ezhu", movie: "Maryan", year: 2013, music: "A.R. Rahman", lit: "Heart, Rise Up", hint: "A fisherman stranded in Africa finds the will to survive." },
  { song: "Ponni Nadhi", movie: "Ponniyin Selvan: I", year: 2022, music: "A.R. Rahman", lit: "River Ponni", hint: "A spy rides along the Kaveri in the Chola country." },
  { song: "Vilaiyaadu Mankatha", movie: "Mankatha", year: 2011, music: "Yuvan Shankar Raja", lit: "Play the Card Game", hint: "A corrupt cop's swaggering theme in a heist over betting money." },
  { song: "Thuli Thuli", movie: "Paiyaa", year: 2010, music: "Yuvan Shankar Raja", lit: "Drop by Drop", hint: "A road-trip romance song in the rain." },
  { song: "Adada Mazhaida", movie: "Paiyaa", year: 2010, music: "Yuvan Shankar Raja", lit: "Wow, It's Raining!", hint: "A drenched, playful dance on the highway." },
  { song: "Kangal Irandal", movie: "Subramaniapuram", year: 2008, music: "James Vasanthan", lit: "With Two Eyes", hint: "A shy 1980s Madurai romance told through stolen glances." },
  { song: "Kaavaalaa", movie: "Jailer", year: 2023, music: "Anirudh", lit: "Do You Want It?", hint: "A glamorous dance number that went viral with a hook step." },
  { song: "Hukum", movie: "Jailer", year: 2023, music: "Anirudh", lit: "The Command", hint: "A retired jailer's mass theme announcing who's in charge." },
  { song: "Naa Ready", movie: "Leo", year: 2023, music: "Anirudh", lit: "I'm Ready", hint: "A gangster's swaggering dance with a crowd of hundreds." },
  { song: "Kutti Story", movie: "Master", year: 2021, music: "Anirudh", lit: "A Little Story", hint: "A motivational English-Tamil pep talk turned into a song." },
];

/* 2 · Emoji movie clues. */
GDATA.emoji = [
  { e: "🦁☕🍫🔫", m: "Leo" }, { e: "🚛🍚⛓️🔫", m: "Kaithi" }, { e: "🗑️💈🔪👧", m: "Maharaja" },
  { e: "🔁⏰🎤🔫", m: "Maanaadu" }, { e: "🎹🎁🪆🔪", m: "Ratsasan" }, { e: "🌳👻❓🔫", m: "Vikram Vedha" },
  { e: "🤖❤️🦟⚡", m: "Enthiran" }, { e: "🙏⚖️🎭😈", m: "Anniyan" }, { e: "🤼🏃‍♀️🗼🏍️", m: "Ghilli" },
  { e: "🪖💣😴🔫", m: "Thuppakki" }, { e: "👯💧🌾🥤", m: "Kaththi" }, { e: "🩺🎩🃏🏥", m: "Mersal" },
  { e: "✈️💸1️⃣🎫", m: "Soorarai Pottru" }, { e: "⚖️🐍🚔🤰", m: "Jai Bhim" }, { e: "🌾🔪👨‍👦🏃", m: "Asuran" },
  { e: "📸🏫💔🌙", m: "96" }, { e: "📱🔄💑😱", m: "Love Today" }, { e: "💊👩‍👧🚗🏥", m: "Kolamavu Kokila" },
  { e: "🪖🩺👧🔍", m: "Doctor" }, { e: "🎭💀🧪👶", m: "Vikram" }, { e: "👴🔑👑🏛️", m: "Jailer" },
  { e: "👨‍🏫🍺🏫⚔️", m: "Master" }, { e: "🛺🎩💼🔫", m: "Baashha" }, { e: "💃👻🏰🕵️", m: "Chandramukhi" },
  { e: "👴🇮🇳☝️🔪", m: "Indian" }, { e: "🔟🦠🌊🎭", m: "Dasavathaaram" }, { e: "🎬🚗👮👨‍👩‍👧", m: "Papanasam" },
  { e: "🥚🥚🍕🏘️", m: "Kaaka Muttai" }, { e: "🐕⚖️🎓🚂", m: "Pariyerum Perumal" }, { e: "🎓🤓🏍️👶", m: "Nanban" },
  { e: "💰⚫⚪🏥", m: "Sivaji" }, { e: "🐴👑🏰💃", m: "Muthu" }, { e: "🏏💰🃏🔫", m: "Mankatha" },
  { e: "🍰👧👮💥", m: "Theri" }, { e: "🏔️🪖🇮🇳🔥", m: "Roja" }, { e: "⚽👩👨‍🏫🔪", m: "Bigil" },
  { e: "👮🧠💊🏢", m: "Thani Oruvan" }, { e: "👻🏚️🙏🏳️‍⚧️", m: "Kanchana" }, { e: "🐓🐓⚔️🏆", m: "Aadukalam" },
  { e: "🛵🍕👴💔", m: "Thiruchitrambalam" }, { e: "🚗🅿️😡🏠", m: "Parking" }, { e: "🚌⌛🔀💔", m: "12B" },
];

/* 3 · Iconic dialogues, translated literally. */
GDATA.dialogues = [
  { lit: "No need to pull out any nails!", ta: "Aaniye pudunga vendaam", movie: "Friends (2001)", who: "Vadivelu as contractor Nesamani" },
  { lit: "It will come… but it won't come!", ta: "Varum… aana varaadhu", movie: "Aadhavan (2009)", who: "Vadivelu as Bannerjee" },
  { lit: "Brother-in-law, he has planted the wedge!", ta: "Maappu, vachitaan da aappu!", movie: "Chandramukhi (2005)", who: "Vadivelu as Murugesan" },
  { lit: "If I say it once, it is the same as saying it a hundred times.", ta: "Naan oru thadava sonna, nooru thadava sonna maadhiri", movie: "Baashha (1995)", who: "Rajinikanth as Manikkam / Baashha" },
  { lit: "My way is a separate way.", ta: "En vazhi thani vazhi", movie: "Padayappa (1999)", who: "Rajinikanth as Padayappa" },
  { lit: "Only pigs come in herds. The lion comes single.", ta: "Panninga dhaan kootama varum, singam single-a dhaan varum", movie: "Sivaji (2007)", who: "Rajinikanth as Sivaji" },
  { lit: "How is this?", ta: "Idhu eppadi irukku?", movie: "16 Vayathinile (1977)", who: "Rajinikanth as Parattai" },
  { lit: "Once I have decided, I will not listen even to my own words.", ta: "Oru thadava mudivu panitta, en pecha naane kekka maaten", movie: "Pokkiri (2007)", who: "Vijay as Tamizh" },
  { lit: "Bravo! A proper competition.", ta: "Sabaash, sariyana potti!", movie: "Vanjikottai Valiban (1958)", who: "P.S. Veerappa during the dance-off" },
  { lit: "Happiness.", ta: "Magizhchi", movie: "Kabali (2016)", who: "Rajinikanth as Kabaleeswaran" },
  { lit: "That one is this one.", ta: "Adhu dhaan idhu", movie: "Karakattakkaran (1989)", who: "Senthil to Goundamani, in the banana scene" },
  { lit: "When I come, how I come, nobody knows. But at the time I must come, I will come correctly.", ta: "Naan eppo varuven, eppadi varuvennu yaarukkum theriyaadhu… aana vara vendiya nerathula correct-a varuven", movie: "Muthu (1995)", who: "Rajinikanth as Muthu" },
];

/* 10 · Plots, badly explained. */
GDATA.plots = [
  { p: "Two polite neighbours turn into psycho enemies over a few square feet of empty concrete.", m: "Parking" },
  { p: "A man misses a bus, and the film splits into one life where he caught it and one where he didn't.", m: "12B" },
  { p: "A scientist builds a metal man who then falls for the scientist's girlfriend.", m: "Enthiran" },
  { p: "A couple swaps phones for one day and learns that privacy was the only thing holding them together.", m: "Love Today" },
  { p: "Two school sweethearts meet at a reunion and spend one very long night not saying the obvious.", m: "96" },
  { p: "A man keeps waking up to the same day until he can stop a political assassination.", m: "Maanaadu" },
  { p: "A freshly released prisoner who just wants to meet his daughter drives a lorry full of poisoned cops all night.", m: "Kaithi" },
  { p: "Two slum kids sell crow eggs and coal so they can taste one pizza.", m: "Kaaka Muttai" },
  { p: "A cable TV operator uses everything he learned from watching movies to protect his family from the police.", m: "Papanasam" },
  { p: "A rebel from a village wants everyone to fly for one rupee and takes on the whole airline industry.", m: "Soorarai Pottru" },
  { p: "A lawyer fights for a pregnant woman whose husband vanished in police custody.", m: "Jai Bhim" },
  { p: "A kabaddi player 'kidnaps' a girl to save her from a villain who wants to marry her.", m: "Ghilli" },
  { p: "A rule-obsessed lawyer moonlights as a murderous punisher and a stylish model, without knowing it.", m: "Anniyan" },
  { p: "A timid girl starts smuggling drugs to pay for her mother's cancer treatment.", m: "Kolamavu Kokila" },
  { p: "An army man on holiday spends his whole vacation hunting sleeper cells in Mumbai.", m: "Thuppakki" },
  { p: "A con man swaps places with his lookalike to fight a cola company stealing a village's water.", m: "Kaththi" },
  { p: "Three engineering students, one genius, and a baby delivered with help from a vacuum cleaner.", m: "Nanban" },
  { p: "A failed filmmaker who studied serial killers for a script becomes a cop and finds a real one.", m: "Ratsasan" },
  { p: "A carrom player gets pulled into the gang politics of a coastal neighbourhood.", m: "Vada Chennai" },
  { p: "A peaceful farmer with a violent past runs through forests to save his son after a land feud.", m: "Asuran" },
  { p: "A law student faces caste humiliation, and the saddest character is a black dog.", m: "Pariyerum Perumal" },
  { p: "A psychiatrist moves into a haunted palace, and the ghost turns out to be someone's split personality.", m: "Chandramukhi" },
  { p: "One man plays ten people while a vial of deadly virus travels toward a tsunami.", m: "Dasavathaaram" },
  { p: "A humble auto driver hides the fact that he was once a feared Bombay don.", m: "Baashha" },
  { p: "A loyal servant of a rich landlord turns out to be the rightful heir to the whole estate.", m: "Muthu" },
  { p: "A software engineer returns from the US to build free hospitals and ends up converting black money to white.", m: "Sivaji" },
  { p: "An aspiring filmmaker falls for his landlord's daughter, who keeps alternating between yes and no.", m: "Vinnaithaandi Varuvaayaa" },
  { p: "A cop fakes his death and runs a bakery in Kerala with his daughter.", m: "Theri" },
  { p: "An alcoholic professor is posted to a juvenile home run by a gangster.", m: "Master" },
  { p: "An army doctor with zero facial expressions busts a child-trafficking ring.", m: "Doctor" },
  { p: "A café owner in Himachal insists he is not the gangster everyone thinks he is.", m: "Leo" },
  { p: "A retired jailer who seems like a harmless grandpa wages war on an idol-smuggling gang.", m: "Jailer" },
  { p: "A barber files a police complaint about his stolen dustbin.", m: "Maharaja" },
  { p: "An honest IPS officer picks the smartest criminal in the city as his one true enemy.", m: "Thani Oruvan" },
  { p: "An elderly freedom fighter uses an ancient martial art on corrupt officials, including his own son.", m: "Indian" },
  { p: "A village bride goes to Kashmir with her cryptologist husband, who gets kidnapped by militants.", m: "Roja" },
  { p: "A gangster who used to play football coaches a women's football team.", m: "Bigil" },
  { p: "An archaeologist, a coolie and a soldier stumble into a lost Chola kingdom.", m: "Aayirathil Oruvan" },
  { p: "A delivery boy who's scared of his cop father slowly realises his best friend is the one.", m: "Thiruchitrambalam" },
  { p: "A grandpa with a secret past takes on a drug cartel after his son is murdered.", m: "Vikram" },
];

/* 11 · Two truths and a lie. First two are true, the third is the lie (the app shuffles). */
GDATA.truths = [
  { topic: "Tamil cinema", t: ["Kamal Haasan played ten different roles in Dasavathaaram (2008).", "A.R. Rahman's first film as a composer was Roja (1992)."], l: "Rajinikanth's debut film was Baashha (1995).", why: "Rajinikanth debuted in K. Balachander's Apoorva Raagangal (1975). Baashha came 20 years later." },
  { topic: "Tamil cinema", t: ["Sivaji Ganesan won Best Actor at the Afro-Asian Film Festival in Cairo for Veerapandiya Kattabomman.", "Kalathur Kannamma (1960) was Kamal Haasan's first film, as a child actor."], l: "Vijay's first film as the hero was Ghilli (2004).", why: "Vijay's first lead role was Naalaiya Theerpu (1992), more than a decade before Ghilli." },
  { topic: "Cricket", t: ["A 13-year-old Sachin Tendulkar once fielded as a substitute for Pakistan in a 1987 exhibition match.", "India won the first-ever T20 World Cup in 2007 under MS Dhoni."], l: "Chennai Super Kings won the very first IPL in 2008.", why: "Rajasthan Royals, led by Shane Warne, won IPL 2008. CSK lost that final." },
  { topic: "Cricket", t: ["Anil Kumble took all 10 wickets in an innings against Pakistan in Delhi in 1999.", "Rohit Sharma has scored three double centuries in ODIs."], l: "MS Dhoni scored a century in his very first ODI innings.", why: "Dhoni was run out for a duck in his ODI debut against Bangladesh in 2004." },
  { topic: "World history", t: ["Oxford University was already teaching before the Aztec city of Tenochtitlan was founded.", "Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid."], l: "The Great Wall of China is easily visible from the Moon with the naked eye.", why: "The wall is long but very narrow. From the Moon it is completely invisible to the naked eye." },
  { topic: "Science", t: ["Honey found in ancient Egyptian tombs was still edible.", "An octopus has three hearts."], l: "Lightning never strikes the same place twice.", why: "Lightning often strikes the same spot. Tall buildings get hit many times a year." },
  { topic: "Science", t: ["A day on Venus is longer than its year.", "Botanically, bananas are berries but strawberries are not."], l: "Humans use only 10% of their brains.", why: "This is a myth. Brain scans show activity across almost the whole brain." },
  { topic: "India", t: ["Chess grew out of an ancient Indian game called chaturanga.", "Chennai's Marina is one of the longest urban beaches in the world."], l: "Tamil Nadu's state animal is the Bengal tiger.", why: "Tamil Nadu's state animal is the Nilgiri tahr, a mountain goat of the Western Ghats." },
  { topic: "Tamil cinema", t: ["Aishwarya Rai starred opposite Rajinikanth in Enthiran (2010).", "Ilaiyaraaja recorded a symphony with London's Royal Philharmonic Orchestra in 1993."], l: "Mani Ratnam directed Baahubali.", why: "Baahubali was directed by S.S. Rajamouli." },
  { topic: "Tamil cinema", t: ["Kaithi (2019) has no heroine and no song sequences.", "Vikram (2022) is set in the same universe as Kaithi."], l: "Vikram (2022) is a remake of a Hollywood film.", why: "Vikram (2022) is an original Lokesh Kanagaraj story. It takes its title from Kamal's 1986 film Vikram." },
  { topic: "Cricket", t: ["R. Ashwin was born in Chennai.", "Kris Srikkanth was part of India's 1983 World Cup-winning team."], l: "India has never lost a 50-over World Cup final.", why: "India lost the 2003 final and the 2023 final, both to Australia." },
  { topic: "History", t: ["Rajendra Chola I sent a naval expedition against the Srivijaya empire in Southeast Asia.", "The Brihadeeswarar Temple in Thanjavur was completed around 1010 CE."], l: "The Taj Mahal was built by Emperor Akbar.", why: "Shah Jahan built the Taj Mahal, in memory of his wife Mumtaz Mahal. Akbar was his grandfather." },
  { topic: "Nature", t: ["Sharks existed before trees did.", "Wombats produce cube-shaped poop."], l: "Goldfish have a memory span of only three seconds.", why: "Goldfish can remember things for months and can even be trained." },
  { topic: "Space", t: ["Neptune was the first planet found by mathematical prediction rather than by observation.", "Chandrayaan-3 landed near the Moon's south pole in 2023."], l: "Mercury is the hottest planet in the solar system.", why: "Venus is hotter. Its thick carbon-dioxide atmosphere traps heat, even though Mercury is closer to the Sun." },
  { topic: "Food", t: ["Chilli peppers reached India from the Americas, via Portuguese traders.", "Idli-like steamed cakes are mentioned in Kannada literature from the 10th century."], l: "Filter coffee came to South India from Brazil in the early 1900s.", why: "Legend says Baba Budan smuggled coffee beans from Yemen to Karnataka's hills in the 1600s." },
];

/* 12 · Odd one out — first rule is correct, others are decoys. */
GDATA.odd = [
  { items: ["Ghilli", "Pokkiri", "Thirupaachi", "Anniyan"], odd: "Anniyan", rules: ["Vijay plays the hero in the other three", "The other three were directed by Shankar", "The other three are set in Madurai", "The other three released in the 1990s"] },
  { items: ["Chennai Super Kings", "Mumbai Indians", "Kolkata Knight Riders", "Delhi Capitals"], odd: "Delhi Capitals", rules: ["The other three have won the IPL", "The other three play in yellow", "The other three were founded after 2010", "The other three are from South India"] },
  { items: ["Potato", "Carrot", "Radish", "Tomato"], odd: "Tomato", rules: ["The other three grow underground", "The other three are red", "The other three came from the Americas", "The other three are fruits"] },
  { items: ["2", "3", "5", "9"], odd: "9", rules: ["The other three are prime numbers", "The other three are odd numbers", "The other three are perfect squares", "The other three are factors of 10"] },
  { items: ["16", "25", "36", "51"], odd: "51", rules: ["The other three are perfect squares", "The other three are even numbers", "The other three are multiples of 4", "The other three are prime"] },
  { items: ["Roja", "Bombay", "Dil Se", "Nayakan"], odd: "Nayakan", rules: ["A.R. Rahman composed the music for the other three", "Mani Ratnam directed the other three", "Kamal Haasan starred in the other three", "The other three are Hindi films"] },
  { items: ["Kaithi", "Master", "Vikram", "Viswasam"], odd: "Viswasam", rules: ["Lokesh Kanagaraj directed the other three", "Vijay starred in the other three", "The other three released in 2019", "The other three have no songs"] },
  { items: ["Enthiran", "Sivaji", "Anniyan", "Kaakha Kaakha"], odd: "Kaakha Kaakha", rules: ["Shankar directed the other three", "Rajinikanth starred in the other three", "Harris Jayaraj scored the other three", "The other three are cop films"] },
  { items: ["Madurai", "Coimbatore", "Tiruchirappalli", "Bengaluru"], odd: "Bengaluru", rules: ["The other three are in Tamil Nadu", "The other three are coastal cities", "The other three are state capitals", "The other three have metro rail"] },
  { items: ["Kaveri", "Vaigai", "Thamirabarani", "Ganga"], odd: "Ganga", rules: ["The other three flow through Tamil Nadu", "The other three flow into the Arabian Sea", "The other three start in the Himalayas", "The other three are dry all year"] },
  { items: ["Anil Kumble", "Harbhajan Singh", "R. Ashwin", "Zaheer Khan"], odd: "Zaheer Khan", rules: ["The other three are spin bowlers", "The other three captained India", "The other three are left-handed", "The other three are from Karnataka"] },
  { items: ["Python", "Cobra", "Krait", "Russell's viper"], odd: "Python", rules: ["The other three are venomous", "The other three are found only in Africa", "The other three can fly", "The other three lay no eggs"] },
  { items: ["Whale", "Dolphin", "Shark", "Seal"], odd: "Shark", rules: ["The other three are mammals", "The other three live in fresh water", "The other three are fish", "The other three have no teeth"] },
  { items: ["Violin", "Veena", "Sitar", "Flute"], odd: "Flute", rules: ["The other three are string instruments", "The other three are percussion", "The other three are from Europe", "The other three need electricity"] },
  { items: ["Idli", "Dosa", "Appam", "Puri"], odd: "Puri", rules: ["The other three use a fermented batter", "The other three are deep-fried", "The other three are sweet", "The other three are made from wheat"] },
  { items: ["Square", "Rectangle", "Rhombus", "Triangle"], odd: "Triangle", rules: ["The other three have four sides", "The other three have only right angles", "The other three are 3-D shapes", "The other three have equal sides"] },
  { items: ["Anirudh", "Harris Jayaraj", "Yuvan Shankar Raja", "Gautham Menon"], odd: "Gautham Menon", rules: ["The other three are music composers", "The other three are lead actors", "The other three are film directors", "The other three are lyricists"] },
  { items: ["Iron", "Copper", "Gold", "Brass"], odd: "Brass", rules: ["The other three are chemical elements (brass is an alloy)", "The other three are magnetic", "The other three are yellow", "The other three rust easily"] },
  { items: ["8", "27", "64", "100"], odd: "100", rules: ["The other three are perfect cubes", "The other three are even", "The other three are perfect squares", "The other three are multiples of 4"] },
  { items: ["January", "March", "May", "June"], odd: "June", rules: ["The other three have 31 days", "The other three start with a vowel", "The other three are winter months", "The other three have 30 days"] },
  { items: ["Mercury", "Venus", "Earth", "Moon"], odd: "Moon", rules: ["The other three are planets", "The other three have rings", "The other three have no atmosphere", "The other three are gas giants"] },
];

/* 6 · Tamil stars for 20 Questions.
   f female · era 0 = first film before 1980, 1 = 1980–1999, 2 = 2000 or later
   com comedian · pol founded a party or held elected office · dir directed a feature
   tv began on television · out born outside Tamil Nadu · fam a parent worked in films · rip has passed away */
GDATA.stars = [
  ["Rajinikanth", { era: 0, out: 1 }], ["Kamal Haasan", { era: 0, pol: 1, dir: 1 }], ["M.G. Ramachandran", { era: 0, pol: 1, dir: 1, out: 1, rip: 1 }],
  ["Sivaji Ganesan", { era: 0, pol: 1, rip: 1 }], ["Gemini Ganesan", { era: 0, rip: 1 }], ["Vijay", { era: 1, pol: 1, fam: 1 }],
  ["Ajith Kumar", { era: 1, out: 1 }], ["Suriya", { era: 1, fam: 1 }], ["Karthi", { era: 2, fam: 1 }], ["Vikram", { era: 1, fam: 1 }],
  ["Dhanush", { era: 2, dir: 1, fam: 1 }], ["Sivakarthikeyan", { era: 2, tv: 1 }], ["Vijay Sethupathi", { era: 2 }],
  ["Vijayakanth", { era: 0, pol: 1, dir: 1, rip: 1 }], ["Sathyaraj", { era: 0, dir: 1 }], ["Prabhu Deva", { era: 1, dir: 1, out: 1, fam: 1 }],
  ["Vadivelu", { era: 1, com: 1 }], ["Goundamani", { era: 0, com: 1 }], ["Vivek", { era: 1, com: 1, rip: 1 }],
  ["Santhanam", { era: 2, com: 1, tv: 1 }], ["Yogi Babu", { era: 2, com: 1, tv: 1 }], ["Manorama", { f: 1, era: 0, com: 1, rip: 1 }],
  ["Jayalalithaa", { f: 1, era: 0, pol: 1, out: 1, fam: 1, rip: 1 }], ["Sridevi", { f: 1, era: 0, rip: 1 }], ["Khushbu", { f: 1, era: 1, out: 1 }],
  ["Nayanthara", { f: 1, era: 2, tv: 1, out: 1 }], ["Trisha", { f: 1, era: 1 }], ["Jyothika", { f: 1, era: 1, out: 1, fam: 1 }],
  ["Simran", { f: 1, era: 1, tv: 1, out: 1 }], ["Keerthy Suresh", { f: 1, era: 2, fam: 1 }], ["Samantha", { f: 1, era: 2 }],
  ["Sai Pallavi", { f: 1, era: 2, tv: 1 }], ["Sadha", { f: 1, era: 2, out: 1 }], ["Shruti Haasan", { f: 1, era: 2, fam: 1 }],
  ["Aishwarya Rajesh", { f: 1, era: 2, tv: 1, fam: 1 }], ["Ramya Krishnan", { f: 1, era: 1 }], ["Sarathkumar", { era: 1, pol: 1, out: 1 }],
  ["Pradeep Ranganathan", { era: 2, dir: 1 }], ["Prakash Raj", { era: 1, dir: 1, tv: 1, out: 1 }], ["Vishal", { era: 2, fam: 1 }],
  ["Arya", { era: 2, out: 1 }],
];
GDATA.starQs = [
  { k: "f", q: "Is your star a woman?" },
  { k: "era0", q: "Did their first film release before 1980?" },
  { k: "era2", q: "Did their first film release in 2000 or later?" },
  { k: "com", q: "Are they best known as a comedian?" },
  { k: "pol", q: "Have they founded a party or held elected office?" },
  { k: "dir", q: "Have they directed a feature film?" },
  { k: "tv", q: "Did they start out on television?" },
  { k: "out", q: "Were they born outside Tamil Nadu?" },
  { k: "fam", q: "Did a parent of theirs work in films?" },
  { k: "rip", q: "Have they passed away?" },
];

/* 9 · Films and their cast — the app's reel for Six Degrees. */
GDATA.films = [
  ["Friends", 2001, "Vijay|Suriya|Vadivelu|Devayani"], ["Thimiru", 2006, "Vishal|Vadivelu|Reemma Sen"],
  ["Sandakozhi 2", 2018, "Vishal|Keerthy Suresh|Varalaxmi Sarathkumar"], ["Remo", 2016, "Sivakarthikeyan|Keerthy Suresh"],
  ["Rajinimurugan", 2016, "Sivakarthikeyan|Keerthy Suresh|Soori"], ["Amaran", 2024, "Sivakarthikeyan|Sai Pallavi"],
  ["Ghilli", 2004, "Vijay|Trisha|Prakash Raj"], ["Pokkiri", 2007, "Vijay|Asin|Prakash Raj|Vadivelu"],
  ["Leo", 2023, "Vijay|Trisha|Arjun|Gautham Menon"], ["Master", 2021, "Vijay|Vijay Sethupathi|Arjun Das"],
  ["Vikram", 2022, "Kamal Haasan|Vijay Sethupathi|Fahadh Faasil|Suriya"], ["Petta", 2019, "Rajinikanth|Vijay Sethupathi|Trisha|Simran"],
  ["Jailer", 2023, "Rajinikanth|Ramya Krishnan|Yogi Babu"], ["Baashha", 1995, "Rajinikanth|Nagma|Raghuvaran"],
  ["Padayappa", 1999, "Rajinikanth|Sivaji Ganesan|Ramya Krishnan|Soundarya"], ["Sivaji", 2007, "Rajinikanth|Shriya Saran|Vivek"],
  ["Enthiran", 2010, "Rajinikanth|Aishwarya Rai|Santhanam"], ["Thevar Magan", 1992, "Kamal Haasan|Sivaji Ganesan|Revathi|Nassar"],
  ["Moondram Pirai", 1982, "Kamal Haasan|Sridevi"], ["16 Vayathinile", 1977, "Kamal Haasan|Sridevi|Rajinikanth"],
  ["Kaakha Kaakha", 2003, "Suriya|Jyothika"], ["Singam", 2010, "Suriya|Anushka Shetty|Prakash Raj|Vivek"],
  ["Jai Bhim", 2021, "Suriya|Prakash Raj|Lijomol Jose"], ["Kaithi", 2019, "Karthi|Narain|Arjun Das"],
  ["Ponniyin Selvan: I", 2022, "Vikram|Aishwarya Rai|Jayam Ravi|Karthi|Trisha|Prakash Raj|Sarathkumar"],
  ["Anniyan", 2005, "Vikram|Sadha|Prakash Raj|Vivek"], ["Jayam", 2003, "Jayam Ravi|Sadha"],
  ["Pithamagan", 2003, "Vikram|Suriya|Laila"], ["Saamy", 2003, "Vikram|Trisha"],
  ["3", 2012, "Dhanush|Shruti Haasan|Sivakarthikeyan"], ["Velaiilla Pattadhari", 2014, "Dhanush|Amala Paul|Saranya Ponvannan|Vivek"],
  ["Maari 2", 2018, "Dhanush|Sai Pallavi|Varalaxmi Sarathkumar"], ["Vada Chennai", 2018, "Dhanush|Aishwarya Rajesh|Andrea Jeremiah|Samuthirakani"],
  ["Vikram Vedha", 2017, "Madhavan|Vijay Sethupathi|Varalaxmi Sarathkumar"], ["Alaipayuthey", 2000, "Madhavan|Shalini"],
  ["Amarkalam", 1999, "Ajith Kumar|Shalini"], ["Mankatha", 2011, "Ajith Kumar|Arjun|Trisha"],
  ["Viswasam", 2019, "Ajith Kumar|Nayanthara"], ["Billa", 2007, "Ajith Kumar|Nayanthara|Prabhu"],
  ["Naanum Rowdy Dhaan", 2015, "Vijay Sethupathi|Nayanthara|Parthiban"], ["Kolamavu Kokila", 2018, "Nayanthara|Yogi Babu"],
  ["Doctor", 2021, "Sivakarthikeyan|Priyanka Mohan|Yogi Babu"], ["Love Today", 2022, "Pradeep Ranganathan|Ivana|Sathyaraj|Yogi Babu"],
  ["Raja Rani", 2013, "Arya|Nayanthara|Jai|Nazriya Nazim|Sathyaraj|Santhanam"], ["Boss Engira Bhaskaran", 2010, "Arya|Nayanthara|Santhanam"],
  ["Vinnaithaandi Varuvaayaa", 2010, "Silambarasan|Trisha"], ["Maanaadu", 2021, "Silambarasan|S.J. Suryah|Kalyani Priyadarshan"],
  ["Ratsasan", 2018, "Vishnu Vishal|Amala Paul"], ["Maharaja", 2024, "Vijay Sethupathi|Anurag Kashyap|Mamta Mohandas"],
  ["Mersal", 2017, "Vijay|Samantha|Kajal Aggarwal|Nithya Menen|S.J. Suryah|Vadivelu"], ["Theri", 2016, "Vijay|Samantha|Amy Jackson|Prabhu"],
  ["Kaththi", 2014, "Vijay|Samantha"], ["Thuppakki", 2012, "Vijay|Kajal Aggarwal"], ["Nanban", 2012, "Vijay|Jiiva|Srikanth|Sathyaraj"],
  ["Chandramukhi", 2005, "Rajinikanth|Jyothika|Prabhu|Nayanthara|Vadivelu"], ["Muthu", 1995, "Rajinikanth|Meena|Vadivelu"],
  ["Anbe Sivam", 2003, "Kamal Haasan|Madhavan"], ["Aayutha Ezhuthu", 2004, "Suriya|Madhavan|Siddharth|Trisha"],
  ["Aayirathil Oruvan", 1965, "M.G. Ramachandran|Jayalalithaa"], ["Enga Veettu Pillai", 1965, "M.G. Ramachandran|B. Saroja Devi"],
  ["Anbe Vaa", 1966, "M.G. Ramachandran|B. Saroja Devi|Nagesh"], ["Pasamalar", 1961, "Sivaji Ganesan|Savitri|Gemini Ganesan"],
  ["Thillana Mohanambal", 1968, "Sivaji Ganesan|Padmini|Nagesh|Manorama"], ["Kalathur Kannamma", 1960, "Gemini Ganesan|Savitri|Kamal Haasan"],
  ["Kalyana Parisu", 1959, "Gemini Ganesan|B. Saroja Devi"], ["Aadhavan", 2009, "Suriya|Nayanthara|Vadivelu|B. Saroja Devi"],
  ["Michael Madana Kama Rajan", 1990, "Kamal Haasan|Khushbu|Nagesh|Urvashi"], ["Avvai Shanmughi", 1996, "Kamal Haasan|Meena|Gemini Ganesan|Nagesh"],
  ["Panchathanthiram", 2002, "Kamal Haasan|Simran|Ramya Krishnan|Jayaram"], ["Thenali", 2000, "Kamal Haasan|Jyothika|Jayaram"],
  ["Indian", 1996, "Kamal Haasan|Manisha Koirala|Goundamani"], ["Gentleman", 1993, "Arjun|Goundamani|Madhoo"],
  ["Mudhalvan", 1999, "Arjun|Manisha Koirala|Vadivelu|Raghuvaran"], ["Karakattakkaran", 1989, "Ramarajan|Kanaka|Goundamani"],
  ["Annamalai", 1992, "Rajinikanth|Khushbu"], ["Captain Prabhakaran", 1991, "Vijayakanth|Sarathkumar"],
  ["Ramana", 2002, "Vijayakanth|Simran"], ["Chinna Gounder", 1992, "Vijayakanth|Goundamani|Sukanya"],
  ["Kadhalan", 1994, "Prabhu Deva|Nagma|Vadivelu"], ["Kushi", 2000, "Vijay|Jyothika|Vivek"],
  ["Vaali", 1999, "Ajith Kumar|Simran|Jyothika"], ["Kaadhal Kottai", 1996, "Ajith Kumar|Devayani"],
  ["Minnale", 2001, "Madhavan|Reemma Sen|Vivek"], ["96", 2018, "Vijay Sethupathi|Trisha"],
  ["Super Deluxe", 2019, "Vijay Sethupathi|Samantha|Fahadh Faasil|Ramya Krishnan"], ["Kaathuvaakula Rendu Kaadhal", 2022, "Vijay Sethupathi|Nayanthara|Samantha"],
  ["Darbar", 2020, "Rajinikanth|Nayanthara|Yogi Babu"], ["Annaatthe", 2021, "Rajinikanth|Nayanthara|Keerthy Suresh|Khushbu|Meena"],
  ["Sarkar", 2018, "Vijay|Keerthy Suresh|Varalaxmi Sarathkumar|Yogi Babu"], ["Bairavaa", 2017, "Vijay|Keerthy Suresh"],
  ["Bigil", 2019, "Vijay|Nayanthara|Yogi Babu"], ["Varisu", 2023, "Vijay|Sarathkumar|Prakash Raj|Yogi Babu"],
  ["NGK", 2019, "Suriya|Sai Pallavi"], ["Gargi", 2022, "Sai Pallavi"], ["Viduthalai Part 1", 2023, "Soori|Vijay Sethupathi"],
  ["Varuthapadatha Valibar Sangam", 2013, "Sivakarthikeyan|Sathyaraj|Soori"], ["Seema Raja", 2018, "Sivakarthikeyan|Samantha|Soori"],
  ["Kadaikutty Singam", 2018, "Karthi|Sathyaraj"], ["Baahubali: The Beginning", 2015, "Prabhas|Sathyaraj|Ramya Krishnan|Nassar"],
  ["Iruvar", 1997, "Mohanlal|Prakash Raj|Aishwarya Rai"], ["Kandukondain Kandukondain", 2000, "Mammootty|Ajith Kumar|Aishwarya Rai"],
  ["Thalapathi", 1991, "Rajinikanth|Mammootty|Arvind Swamy"], ["Roja", 1992, "Arvind Swamy|Madhoo"],
  ["Dasavathaaram", 2008, "Kamal Haasan|Asin"], ["Vasool Raja MBBS", 2004, "Kamal Haasan|Prabhu|Prakash Raj|Sneha"],
  ["Apoorva Raagangal", 1975, "Kamal Haasan|Rajinikanth|Srividya"], ["Moondru Mudichu", 1976, "Kamal Haasan|Rajinikanth|Sridevi"],
  ["Navarathri", 1964, "Sivaji Ganesan|Savitri"], ["Missiamma", 1955, "Gemini Ganesan|Savitri"],
  ["Adimai Penn", 1969, "M.G. Ramachandran|Jayalalithaa"], ["Server Sundaram", 1964, "Nagesh|K.R. Vijaya"],
  ["Mandela", 2021, "Yogi Babu"], ["Dragon", 2025, "Pradeep Ranganathan|Mysskin|Gautham Menon"],
  ["Thani Oruvan", 2015, "Jayam Ravi|Arvind Swamy|Nayanthara"], ["Arunachalam", 1997, "Rajinikanth|Soundarya|Rambha"],
  ["Ullathai Allitha", 1996, "Karthik|Rambha|Goundamani"], ["Mouna Ragam", 1986, "Mohan|Revathi|Karthik"],
];

/* 14 · Tamil film titles for the Atlas chain. */
GDATA.atlas = `Anniyan|Aadukalam|Asuran|Amaran|Aayirathil Oruvan|Alaipayuthey|Anbe Sivam|Anbe Vaa|Annamalai|Arunachalam|Aadhavan|Ayan|Attakathi|Aranmanai|Avvai Shanmughi|Agni Natchathiram|Anjaathe|Arrambam|Aaranya Kaandam|Anegan|Asal|Azhagi|Autograph|Adimai Penn|Apoorva Raagangal|Apoorva Sagodharargal|Aasai|Amarkalam|Arul|Angadi Theru|Aruvi|Annaatthe|Avan Ivan|Aayutha Ezhuthu|Attahasam|Ambikapathy|Aambala|Aval Appadithan|Aan Paavam|
Baashha|Bigil|Beast|Billa|Bairavaa|Boss Engira Bhaskaran|Bombay|Baana Kaathadi|Baba|Boys|Bharathi|Bheema|Bachelor|Bagheera|Bala|
Chandramukhi|Chennai 600028|Chithha|Captain Prabhakaran|Chinna Gounder|Chinna Thambi|Comali|Coolie|Chekka Chivantha Vaanam|Citizen|Chellamae|Chakra|
Dasavathaaram|Doctor|Darbar|Dhill|Dheena|Dharma Durai|Don|Dragon|Dharala Prabhu|Demonte Colony|Dum Dum Dum|Dhool|Dishyum|Deiva Thirumagal|Dhuruvangal Pathinaaru|Darling|Dagaalty|Dikkiloona|
Enthiran|Ethir Neechal|Enga Veettu Pillai|Engeyum Kadhal|Eeram|Endrendrum Punnagai|Eeswaran|Etharkkum Thunindhavan|Engeyum Eppodhum|Ezhumalai|Enai Noki Paayum Thota|Ennai Arindhaal|
Friends|
Ghilli|Gentleman|Ghajini|Gunaa|Gopura Vasalile|Gargi|Goa|Gemini|Good Night|
Hey Ram|Hero|Hey Sinamika|Harichandra|
Indian|Iruvar|Idhaya Kovil|Ilamai Oonjal Aadukirathu|Irudhi Suttru|Imaikkaa Nodigal|Idhu Kathirvelan Kadhal|Indru Netru Naalai|Irumbu Thirai|Iraivi|Iru Mugan|Inji Iduppazhagi|Idhayathai Thirudathe|Imsai Arasan 23am Pulikesi|Iyarkai|Inga Enna Solluthu|Indra|Idharkuthane Aasaipattai Balakumara|Ivan Thanthiran|Irandam Ulagam|
Jailer|Jai Bhim|Jigarthanda|Jeans|Jilla|Johnny|Jodi|Jayam|Japan|Joker|Jallikattu|Jagame Thandhiram|Jeeva|Jithan|Jil Jung Juk|
Kaithi|Kaththi|Kaala|Kabali|Kanchana|Kaakha Kaakha|Kaaka Muttai|Kadhalan|Kadhal|Kadhal Kottai|Kushi|Karnan|Kolamavu Kokila|Kaadhalum Kadandhu Pogum|Kandukondain Kandukondain|Kaatru Veliyidai|Karakattakkaran|Kalathur Kannamma|Kannathil Muthamittal|Kireedam|Kuruthipunal|Kadal|Kaavalan|Kanaa|Kodi|Komban|Kumki|Kurangu Bommai|Kaali|Kalavani|Kizhakku Cheemayile|Kadhalukku Mariyadhai|Kanden Kadhalai|Kalyana Parisu|Kaappaan|Ko|Kayal|Kanguva|Kadaikutty Singam|Kaathuvaakula Rendu Kaadhal|Kaavalan|
Leo|Love Today|Lingaa|Lubber Pandhu|Laabam|Lakshmi|
Master|Mersal|Maanaadu|Maharaja|Mankatha|Muthu|Mudhalvan|Minnale|Mouna Ragam|Moondram Pirai|Mozhi|Madras|Maari|Mandela|Mahaan|Michael Madana Kama Rajan|Minsara Kanavu|Mudhal Mariyathai|Moondru Mudichu|Mounam Pesiyadhe|Mappillai|Manmadhan|Mynaa|Madrasapattinam|Metro|Maanagaram|Mayakkam Enna|Mugamoodi|Mundhanai Mudichu|Mahanadhi|Mullum Malarum|Mr. Local|Maamannan|Meesaya Murukku|Marina|Mercury|Missiamma|Mayabazar|Maaveeran|Mark Antony|
Nayakan|Nanban|Naan Kadavul|Naanum Rowdy Dhaan|Naduvula Konjam Pakkatha Kaanom|NGK|Nerkonda Paarvai|Nadodigal|Naan Mahaan Alla|Nandha|Nattamai|Neerparavai|Neethaane En Ponvasantham|Ninaithale Inikkum|Navarathri|Nenjirukkum Varai|Nootrukku Nooru|Nerukku Ner|Naalaiya Theerpu|Nenjam Marappathillai|Nimir|Naan Sigappu Manithan|
Oru Kal Oru Kannadi|Oru Naal Oru Kanavu|OK Kanmani|Onaayum Aattukkuttiyum|Oru Thalai Ragam|Oththa Seruppu Size 7|Oh My Kadavule|Oru Kuppai Kathai|
Padayappa|Pokkiri|Petta|Papanasam|Paruthiveeran|Pithamagan|Pariyerum Perumal|Parking|Pudhupettai|Polladhavan|Panchathanthiram|Ponniyin Selvan|Poove Unakkaga|Puthiya Paravai|Pasamalar|Payanangal Mudivathillai|Paiyaa|Pizza|Puli|Pattas|Puthiya Geethai|Priyamaana Thozhi|Ponmagal Vandhal|Padikkadavan|Pa. Paandi|Pannaiyarum Padminiyum|Pichaikkaran|Peranbu|Parthiban Kanavu|
Roja|Ratsasan|Raja Rani|Remo|Rajinimurugan|Ramana|Run|Rhythm|Raavanan|Rangoon|Raatchasi|Rekka|Rajapattai|Rummy|Raayan|
Sivaji|Saamy|Singam|Subramaniapuram|Soorarai Pottru|Super Deluxe|Sarkar|Seema Raja|Sethu|Sillunu Oru Kaadhal|Sandakozhi|Saroja|Sathya|Sindhu Bhairavi|Sakalakala Vallavan|Sarpatta Parambarai|Server Sundaram|Soodhu Kavvum|Sundarapandian|Sura|Sachein|Santosh Subramaniam|Sigaram|Sivakasi|Saattai|Sathuranga Vettai|Siruthai|Sketch|Sivappu Manjal Pachai|
Thuppakki|Theri|Thani Oruvan|Thevar Magan|Thalapathi|Thiruchitrambalam|Thirupaachi|Thenali|Thillu Mullu|Thillana Mohanambal|Thalaivaa|Thaana Serndha Koottam|Thirumalai|Thiruda Thiruda|Thambi|Tik Tik Tik|Thenmerku Paruvakaatru|Thalai Nagaram|Theeran Adhigaaram Ondru|Thunivu|Thadam|Thimiru|Thamirabharani|Thulluvadho Ilamai|Thegidi|Tourist Family|
Unnaipol Oruvan|Ullathai Allitha|Unnale Unnale|Uthama Villain|Ulagam Sutrum Valiban|Uriyadi|Unakkum Enakkum|Unnai Ninaithu|Udhaya|Uzhaippali|Uyarndha Manithan|Ulle Veliye|Uthama Puthiran|Unnai Thedi|
Vikram|Vikram Vedha|Vada Chennai|Varisu|Viswasam|Vedalam|Velaiilla Pattadhari|Vinnaithaandi Varuvaayaa|Vaaranam Aayiram|Vaali|Virumaandi|Vettaiyaadu Vilaiyaadu|Varuthapadatha Valibar Sangam|Vasool Raja MBBS|Vishwaroopam|Veerapandiya Kattabomman|Vanjikottai Valiban|Vallavan|Velayudham|Veeram|Viduthalai|Vettaiyan|Vettaikaaran|Villu|Vaanam|Visaranai|Vivegam|Valimai|Vaathi|Vaagai Sooda Vaa|Varalaru|Vel|Vamsam|
Winner|
Yaan|Yaaradi Nee Mohini|Yennai Arindhaal|Yaavarum Nalam|Yuddham Sei|Yogi|Youth|Yamirukka Bayamey|Yaadhum Oore Yaavarum Kelir`;
