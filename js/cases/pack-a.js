window.CASES = (window.CASES || []).concat([
  {
    id: "a01",
    title: "Morning Newspaper",
    category: "alibi",
    difficulty: 1,
    setting: "Parry’s Corner, Chennai · 11:00 AM",
    story: "A gold shop in Parry’s Corner is robbed at 9:30 this morning. By 11 AM, police question Dinesh, a local thief who is often found near trouble. “Robbery? I already know all about it,” he says, tapping a folded printed newspaper. “I read the full news in this morning’s paper over breakfast at 7 AM. Very sad! I never even left my house.”",
    question: "How did the inspector know Dinesh was lying?",
    options: [
      "A 7 AM printed paper cannot report a robbery that happened at 9:30 the same morning",
      "Morning newspapers in Chennai are never delivered to houses before 8:30 AM",
      "Gold shops never tell newspapers about a robbery on the very same day",
      "His newspaper is folded, which means someone else had already read it"
    ],
    clue: "Compare the time of the robbery with the time he says he read about it.",
    solution: "The robbery happened at 9:30 AM, but Dinesh claims he read about it in print at 7 AM. A newspaper printed overnight cannot report a crime that hadn’t happened yet — he knew the details because he was there."
  },
  {
    id: "a02",
    title: "The Three-Hour Movie",
    category: "alibi",
    difficulty: 2,
    setting: "Anna Salai, Chennai · 11:45 PM",
    story: "A laptop shop is robbed at 11 PM. The owner’s nephew, Tharun, shows a movie ticket. “I was at the 9:15 PM night show of that new three-hour Tamil action film — watched every minute from start to finish. What a climax fight! Then I took an auto and reached home by 11:30, when my aunt called about the theft.” The theatre confirms the movie started on time.",
    question: "How did the inspector know he was lying?",
    options: [
      "A three-hour movie starting at 9:15 ends at 12:15, so he couldn’t be home at 11:30",
      "Cinemas in Chennai never screen full three-hour films for a 9:15 night show",
      "An auto ride across Chennai at night always takes more than one full hour",
      "His ticket shows the seat number, and the theatre said that seat stayed empty"
    ],
    clue: "Add the movie’s three-hour length to its 9:15 PM start time.",
    solution: "A three-hour movie that starts at 9:15 PM finishes around 12:15 AM. If Tharun was already home at 11:30 PM, he didn’t watch the climax at all — he left early and was free at 11 PM."
  },
  {
    id: "a03",
    title: "The Wet Signature",
    category: "alibi",
    difficulty: 2,
    setting: "Mylapore, Chennai · Friday, 4:00 PM",
    story: "Old Mr. Balasubramanian passed away on Wednesday. On Friday his secretary, Aravind, brings a handwritten note to the family lawyer leaving the house to Aravind. “Sir wrote and signed this with his fountain pen in front of me on Monday,” Aravind says, placing it on the table. The lawyer presses his thumb near the signature to hold the paper — and lifts his thumb with a fresh blue ink smudge.",
    question: "How did the lawyer know the note was fake?",
    options: [
      "Fountain-pen ink dries within minutes, so wet ink was written just moments ago",
      "Fountain-pen ink fades to grey in four days, so Monday’s ink would look very pale",
      "A real signature always leaves deep lines in the paper, which this note lacks",
      "Blue ink is never valid for legal notes in India, so it had to be fake"
    ],
    clue: "How long does pen ink take to dry on paper?",
    solution: "Fountain-pen ink dries in seconds or a few minutes. A signature written four days earlier on Monday could never smear on Friday — it was forged right before Aravind walked in, after Mr. Balasubramanian had died."
  },
  {
    id: "a04",
    title: "Full Battery",
    category: "alibi",
    difficulty: 1,
    setting: "Kolli Hills, Tamil Nadu · Monday, 9:00 AM",
    story: "A homestay cash box was emptied on Saturday night. Guest Mathesh says he was far away in the hills. “I was trekking and camping deep in the forest all weekend — no electricity, no charger, no power bank. Both nights I watched online movies on my phone until 3 AM.” He holds up his phone to show his forest photos. The battery icon in the top corner reads 100%.",
    question: "How did the inspector know he was lying?",
    options: [
      "Hours of video streaming with no charger would drain the battery far below 100%",
      "There is no mobile tower inside the forest, so no movies could stream at all",
      "Phones always switch off by themselves in the cool night air of Kolli Hills",
      "A hiker’s phone should have hundreds of photos, but his gallery was empty"
    ],
    clue: "Look at the phone screen itself, not the photos.",
    solution: "Streaming movies for hours across two nights without a charger or power bank would leave a phone nearly dead. A 100% full battery means it was charged recently — Mathesh was back near a power socket, not deep in the forest."
  },
  {
    id: "a05",
    title: "The Morning Bus",
    category: "alibi",
    difficulty: 1,
    setting: "Central Bus Stand, Trichy · 3:00 PM",
    story: "A silk saree shop near Teppakulam is robbed at 11 AM. Suspect Prakash says he wasn’t in town. “I caught the 7 AM express bus to Chennai this morning, visited my cousin, and just got back.” He shows his crumpled bus ticket. It is for the Trichy–Chennai route, dated today, and printed at the bottom: “Issued: 13:42.”",
    question: "How did the inspector know he was lying?",
    options: [
      "The ticket was printed at 1:42 PM, hours after the 7 AM bus he claims he took",
      "Buses from Trichy to Chennai don’t start running until after nine in the morning",
      "A crumpled ticket proves he picked it up from the road and never bought it",
      "Express bus conductors always tear and keep tickets when passengers get down"
    ],
    clue: "Read the time printed at the bottom of the ticket.",
    solution: "A ticket for a 7 AM bus must be issued before 7 AM. His says 13:42 — 1:42 PM — proving he boarded a bus long after the 11 AM robbery, not before it."
  },
  {
    id: "a06",
    title: "The 6:40 Fast Train",
    category: "alibi",
    difficulty: 1,
    setting: "Guindy Station, Chennai · 9:00 PM",
    story: "Heavy rain floods the railway tracks, and Southern Railway cancels every suburban train between Chennai Beach and Tambaram from 5 PM to 8 PM. At 6:30 PM a mobile shop near Guindy station is looted. Shop worker Nithish says he was nowhere near Guindy: “I was stuck at Tambaram. I caught the 6:40 fast local train and got down at Guindy at 7:05, fully drenched.”",
    question: "How did the inspector know he was lying?",
    options: [
      "No local trains ran between 5 and 8 PM, so there was no 6:40 train to catch",
      "Fast local trains from Tambaram never stop at Guindy station at night",
      "A suburban train from Tambaram to Guindy takes over an hour, not 25 minutes",
      "If he had got drenched in heavy rain, his phone would have stopped working"
    ],
    clue: "Read again what Southern Railway did between 5 PM and 8 PM.",
    solution: "All suburban trains were stopped from 5 to 8 PM due to flooding. No 6:40 train ran at all, so Nithish made up the journey to hide where he was at 6:30 PM."
  },
  {
    id: "a07",
    title: "The Short Drive",
    category: "alibi",
    difficulty: 2,
    setting: "Chennai Airport · 9:00 PM",
    story: "A beach house in Mahabalipuram, 55 km south of Chennai, is broken into at 5 PM. Visitor Harish hired a self-drive car at Chennai Airport at 2 PM; the rental paper notes the meter reading at 24,310 km. “I drove 12 kilometres straight to my hotel in Guindy and didn’t touch the car after that,” he says. The inspector looks at the car dashboard. It reads 24,452 km.",
    question: "How did the inspector know he was lying?",
    options: [
      "The car ran 142 km since pickup, far more than a 12 km trip to Guindy",
      "Rental car meters always reset to zero every time a new customer takes a car",
      "Chennai Airport is less than two kilometres from Guindy, not twelve",
      "A car driven just 12 km would still show a completely full petrol tank"
    ],
    clue: "Subtract the pickup kilometre reading from the current dashboard reading.",
    solution: "24,452 minus 24,310 equals 142 km. A 12 km drive to Guindy cannot explain 142 km — easily enough to drive down ECR to Mahabalipuram and return."
  },
  {
    id: "a08",
    title: "Two Weeks in Singapore",
    category: "alibi",
    difficulty: 3,
    setting: "T. Nagar, Chennai · Police Station",
    story: "An office in T. Nagar is robbed on the 9th of the month. Manager Ramesh says he was abroad. “I remember clearly — I flew to Singapore on Monday the 1st, stayed exactly two weeks for a company course, and flew back to Chennai on Sunday the 15th. You can check, I bought chocolates at Changi on the last day.” The inspector slowly checks the dates on his fingers.",
    question: "How did the inspector know he was lying?",
    options: [
      "If the 1st was a Monday, the 15th was also a Monday, so his dates can’t match",
      "Two weeks from the 1st ends on the 14th, so he should have returned then",
      "Company training courses in Singapore always begin on Saturdays, not Mondays",
      "Direct flights between Chennai and Singapore never fly on Sunday nights"
    ],
    clue: "Weekdays repeat every seven days.",
    solution: "Weekdays repeat every 7 days: if the 1st is a Monday, the 8th and 15th are Mondays too. “Sunday the 15th” cannot follow “Monday the 1st” — Ramesh invented the dates and the trip."
  },
  {
    id: "a09",
    title: "The West Window",
    category: "alibi",
    difficulty: 3,
    setting: "White Town, Pondicherry · 8:00 AM",
    story: "An art gallery is robbed at 5:30 AM. Painter Loganathan, who lives in the room above, says he slept through it. “I woke up only at six, when the bright morning rays of the rising sun came straight through my window and fell right on my face.” The inspector looks around his small bedroom. It has only one window, and it faces straight west.",
    question: "How did the inspector know he was lying?",
    options: [
      "The sun rises in the east, so sunrise cannot shine straight in a west window",
      "At six in the morning in Pondicherry the sky is always pitch dark all year",
      "Thick old walls stop any sunlight from reaching a bed inside the room",
      "A painter always keeps curtains shut to protect his paintings from light"
    ],
    clue: "Which direction does the sun rise from?",
    solution: "The rising sun is in the eastern sky. A window facing straight west gets direct sun only in the afternoon and evening, so morning sunlight could never shine through it onto Loganathan’s face."
  },
  {
    id: "a10",
    title: "Impossible Marathon",
    category: "alibi",
    difficulty: 2,
    setting: "Marina Beach, Chennai · Sunday, 11:00 AM",
    story: "A bakery cash box is broken open during the Chennai Marathon. Office clerk Jeevan, who jogs on weekends, gives a proud excuse. “I ran the full 42-kilometre marathon! I started at 9:15 AM and crossed the finish line at 10:45 AM — my best timing ever! Then I went straight for filter coffee.” He holds up a finisher medal still hanging around his neck.",
    question: "How did the inspector know he was lying?",
    options: [
      "Finishing 42 km in 90 minutes would beat the world record by half an hour",
      "Marathon runners must wait in a rest area for one full hour after finishing",
      "Every runner’s medal has their finish time printed on it, and his is blank",
      "The Chennai full marathon is open only to army runners, not office clerks"
    ],
    clue: "How fast can the fastest Olympic marathon runners finish 42 kilometres?",
    solution: "Even Olympic world-record holders take around two hours to run a 42 km marathon. A casual weekend runner finishing in 1 hour 30 minutes is impossible — Jeevan never ran that race."
  },
  {
    id: "a11",
    title: "Never Over Eighty",
    category: "alibi",
    difficulty: 3,
    setting: "Chennai–Bengaluru Highway · 4:00 PM",
    story: "A courier van is stopped and looted near Vellore at 3 PM. Car driver Suresh drove along the same highway. “I drive very carefully, sir. I never crossed 80 km/h all afternoon.” His car’s FASTag SMS alerts show he crossed one toll gate at 2:02 PM and the next toll gate, exactly 160 kilometres ahead, at 2:50 PM — right in time to reach the crime spot.",
    question: "How did the inspector know he was lying?",
    options: [
      "160 km in 48 minutes means an average speed of 200 km/h, far above 80",
      "FASTag machines scan only lorries and buses, never private cars",
      "The highway minimum speed is 100 km/h, so 80 would cause a traffic jam",
      "Two toll gates on an Indian highway are never built 160 kilometres apart"
    ],
    clue: "Calculate how many minutes he took to cover 160 km.",
    solution: "From 2:02 PM to 2:50 PM is just 48 minutes. Driving 160 km in 48 minutes means an average speed of 200 km/h. At 80 km/h it takes two full hours — Suresh sped fast to reach the van."
  },
  {
    id: "a12",
    title: "The Hot Lamp",
    category: "alibi",
    difficulty: 1,
    setting: "Old House, Mylapore, Chennai · 10:00 PM",
    story: "Rare stamps disappear from a locked table drawer in the study room. The owner’s brother, Karthik, frowns. “I haven’t entered that room since afternoon lunch — I’ve been in the kitchen all evening.” The inspector touches the glass bulb of the switched-off brass table lamp on the desk and pulls his hand back fast. The bulb is still burning hot.",
    question: "How did the inspector know he was lying?",
    options: [
      "An electric bulb cools down within minutes, so someone had it on just now",
      "Brass table lamps hold heat for many hours, so it stayed hot from lunch",
      "Filament bulbs give off bright light without getting hot at all",
      "Afternoon sunlight through the window kept the glass bulb hot till 10 PM"
    ],
    clue: "Think about how quickly a switched-off light bulb cools down.",
    solution: "A filament bulb heats up only while turned on and cools down within minutes after switching off. A scorching hot bulb proves someone was using that desk moments ago."
  },
  {
    id: "a13",
    title: "Fresh Snowflakes",
    category: "alibi",
    difficulty: 1,
    setting: "Mall Road, Shimla · 9:25 PM",
    story: "The season’s first snowfall starts at exactly 9 PM. At 9:15 a neighbour’s hotel room is robbed. Ten minutes later, guest Praveen opens his door to police. “I have been inside my room since 6 PM. Didn’t step out even once.” Fresh white snowflakes are still melting on the shoulders of his jacket, and wet shoe prints run across the floor from the back door.",
    question: "How did the inspector know he was lying?",
    options: [
      "Snow started only at 9 PM, so melting flakes on him prove he went out after 9",
      "The first snow in Shimla never falls before midnight in any winter",
      "Anyone indoors since six would have changed out of his jacket and shoes",
      "Melting snow never stays on wool jackets, so someone placed it on him"
    ],
    clue: "What time did the snow start falling?",
    solution: "Snow began falling only at 9 PM. If Praveen had stayed indoors since 6 PM, there couldn’t be fresh snowflakes melting on his shoulders or wet shoe tracks coming from the back door."
  },
  {
    id: "a14",
    title: "The Flooded Sea Path",
    category: "alibi",
    difficulty: 3,
    setting: "Alibaug Fort Island, Maharashtra · 4:00 PM",
    story: "A small shop on the coastal fort island is robbed at 2:30 PM. Tourist Ashok says he left safely after that. “I walked back across the stone sea-path to the beach at 3 PM, without even wetting my shoes.” The notice board on shore reads: “Low tide today: 9:05 AM. The sea path stays above water for only two hours before and after low tide.”",
    question: "How did the inspector know he was lying?",
    options: [
      "High tide arrives about six hours after low tide, so at 3 PM the path was underwater",
      "The sea path to the island is closed by guards every afternoon for cleaning",
      "Sea tides change only once in 24 hours, so the path stayed dry till night",
      "Anyone walking back at 3 PM would get soaked by strong sea waves anyway"
    ],
    clue: "Roughly how many hours pass between low tide and high tide?",
    solution: "Along the coast, high tide arrives roughly six hours after low tide — around 3:15 PM here. With the stone path dry only two hours around 9:05 AM, it was deep underwater at 3 PM, so Ashok couldn’t walk across."
  },
  {
    id: "a15",
    title: "No Interval",
    category: "alibi",
    difficulty: 2,
    setting: "Music Academy, Chennai · 10:30 PM",
    story: "An actor’s green room is robbed at 8:30 PM during a housefull stage drama. Stage helper Vignesh says he was sitting in the audience, not backstage. “I watched the whole drama from row F. During the interval I went outside for a filter coffee, then returned for the second half.” The inspector looks at the printed brochure: “A gripping 100-minute play, performed non-stop with no interval.”",
    question: "How did the inspector know he was lying?",
    options: [
      "The play runs continuously with no interval, so there was no coffee break",
      "Drama halls in Chennai never serve coffee during evening stage shows",
      "Row F is kept only for chief guests, so a stage helper cannot sit there",
      "A 100-minute stage play would have finished well before 8:30 PM"
    ],
    clue: "Read the show brochure’s line carefully.",
    solution: "The brochure clearly states the play has no interval at all. Vignesh’s detailed story of stepping out for coffee during the break is fake — and leaves his whereabouts at 8:30 PM unexplained."
  },
  {
    id: "a16",
    title: "Room 1704",
    category: "alibi",
    difficulty: 2,
    setting: "Star Hotel, Guindy, Chennai · Next morning",
    story: "A wedding guest’s diamond necklace disappears from the hotel lobby lounge at 11:30 PM. Businessman Kishore says he never left his room. “I went up at 8 PM, locked my door, and stayed inside all night.” Only one key card was issued for Room 1704 — the card in his wallet. The hotel door computer shows that card was tapped from outside to open the door at 11:48 PM.",
    question: "How did the inspector know he was lying?",
    options: [
      "Someone inside wouldn’t need to tap in, so he must have returned at 11:48 PM",
      "Hotel door computers record exits too, so 11:48 PM shows when he walked out",
      "Hotel key cards automatically stop working at midnight, so the log is wrong",
      "A guest who locks a room at 8 PM cannot open the door again till morning"
    ],
    clue: "Which side of a hotel door do you swipe or tap the key card on?",
    solution: "A key card is tapped from the corridor outside to unlock and enter a room. If Kishore had stayed inside all night, his single card would never have opened the door at 11:48 PM — he returned right after the theft."
  },
  {
    id: "a17",
    title: "Frozen Fish",
    category: "alibi",
    difficulty: 2,
    setting: "Mettur Dam, Salem · May, 4:00 PM",
    story: "On a burning 36°C May afternoon, a boat shed is robbed at 2 PM. Local fisherman Deva says he was out on the dam waters alone. “I’ve been rowing and fishing since noon, just came ashore an hour ago.” He lifts a bucket showing three large fish, caught “right before I came in.” The inspector touches one fish. It is rock-hard, frozen solid, with white ice frost on its scales.",
    question: "How did the inspector know he was lying?",
    options: [
      "Fish caught an hour ago on a 36°C day couldn’t be frozen rock-hard with ice",
      "Fish cannot live in dam reservoirs during hot May afternoons in Salem",
      "Fish become soft immediately after leaving water and never turn stiff",
      "A real fisherman would have cut and cleaned the fish before returning home"
    ],
    clue: "Think about the hot afternoon weather and the icy state of the fish.",
    solution: "Fresh fish caught an hour earlier on a 36°C day could never be frozen solid with white frost. Frozen fish came straight out of a freezer — Deva bought them to fake a fishing trip."
  },
  {
    id: "a18",
    title: "Cold Fireplace",
    category: "alibi",
    difficulty: 2,
    setting: "Fernhill, Ooty · 10:00 PM",
    story: "It is a freezing, misty night in Ooty. At 8 PM a nearby tea-estate bungalow is broken into. Next door, retired Major Vikram sits in his armchair. “I’ve been sitting right here beside a big blazing fire since 6 PM, reading my book,” he says. The inspector kneels by the fireplace. The floor inside is swept clean, the bricks feel ice-cold, and the basket of dry firewood logs is still completely full.",
    question: "How did the inspector know he was lying?",
    options: [
      "A fire burning for four hours leaves hot ash and warm bricks, not cold stone",
      "Ooty bungalows burn only eucalyptus oil in fireplaces, never wooden logs",
      "Nobody can read a book near firelight without switching on every ceiling light",
      "A big fire on a misty night would trigger the smoke alarm next door"
    ],
    clue: "What remains after burning wood in a fireplace for four hours?",
    solution: "Four hours of wood fire leaves glowing coals, grey ash and hot bricks. A clean, ice-cold fireplace and an untouched firewood basket prove no fire was ever lit — Major Vikram wasn’t sitting at home."
  },
  {
    id: "a19",
    title: "Road to Jaffna",
    category: "science",
    difficulty: 1,
    setting: "Rameswaram, Tamil Nadu · 7:00 AM",
    story: "Stolen ancient temple bronze idols turn up in an antique shop in Jaffna, Sri Lanka. Dealer Sathya insists he never took them across the border. “I visited my uncle in Jaffna last week, yes — I drove my own car all the way from Rameswaram by road! No boat, no ship, no flight — just drove straight there and back. Customs never even checked the back of my car.”",
    question: "How did the inspector know he was lying?",
    options: [
      "Jaffna is across the sea in Sri Lanka, and no road connects it to Rameswaram",
      "Indian private cars are banned from entering Sri Lanka even with permits",
      "Driving from Rameswaram to Jaffna takes three full days, not a quick trip",
      "Customs officers are required by law to check every car at the border"
    ],
    clue: "Picture the map between Rameswaram and Jaffna across the Palk Strait.",
    solution: "Rameswaram and Jaffna are separated by the Palk Strait sea. There is no road or bridge linking India and Sri Lanka, so nobody can drive a car between them — Sathya is hiding how the idols crossed the sea."
  },
  {
    id: "a20",
    title: "The Wrong Star",
    category: "science",
    difficulty: 2,
    setting: "Harbour, Sydney · 2:00 AM",
    story: "A yacht’s cabin is robbed at midnight while docked in Sydney Harbour. Crewman Jegan from Thoothukudi says he was far out on the water in a small boat. “My torch battery died, so I steered home using the North Star. Polaris was shining bright and low over the harbour bridge, so I kept it straight ahead all the way back.” The night sky was totally clear.",
    question: "How did the inspector know he was lying?",
    options: [
      "Sydney is far south of the equator, where the North Star is never visible",
      "Polaris is far too dim to see from a small boat moving on sea waves",
      "The North Star moves across the sky every hour, so sailors can’t steer by it",
      "The North Star shines brightly only during winter months in Australia"
    ],
    clue: "From which half of the Earth can you see the North Star?",
    solution: "The North Star (Polaris) sits directly above the North Pole. From 34° south in Sydney, it stays below the horizon all night, every night — Jegan could never have seen it, let alone steered by it."
  },
  {
    id: "a21",
    title: "Dark Before Dinner",
    category: "science",
    difficulty: 3,
    setting: "Kashgar, Western China · Late June",
    story: "A market shop in Kashgar is robbed at 8:30 PM. Indian traveller Gautam says he saw a man running away but couldn’t see his face. “It was pitch dark already — I looked at my phone, 8:30 PM exact. Too dark to see a face.” Kashgar lies on China’s far western edge, yet every phone across China follows one clock: Beijing time.",
    question: "How did the inspector know he was lying?",
    options: [
      "Beijing time is hours ahead of the sun out west; at 8:30 PM it was still daylight",
      "Western China never gets dark in June because it lies inside the Arctic Circle",
      "Phones in Kashgar change to local time automatically, so 8:30 meant 6:30 PM",
      "Market streets in Kashgar have bright floodlights on every shop all night"
    ],
    clue: "All of China follows one single time zone across a huge east–west distance.",
    solution: "Because China uses only Beijing time, the sun in far-west Kashgar runs two to three hours later by the clock. In late June, sunset is after 10 PM Beijing time — so at 8:30 PM it was still bright daylight."
  },
  {
    id: "a22",
    title: "Sunset in the Arctic",
    category: "science",
    difficulty: 2,
    setting: "Tromsø, Norway · 20 December",
    story: "A shop near Tromsø harbour is robbed around 2 PM. Witness Anitha, an engineer working in Norway, describes the getaway car clearly. “I remember the exact time because I stood by the sea watching the sun set behind the mountains — the sky turned gold and pink as the sun went down. Right then, this car sped past me.”",
    question: "How did the detective know her story was false?",
    options: [
      "In late December, Tromsø has polar night — the sun never rises there at all",
      "In Tromsø in winter, the sun always sets around 6 PM, not at 2 PM",
      "Tall mountains block the harbour so nobody there ever sees a sunset",
      "Arctic winter skies turn only green from northern lights, never gold or pink"
    ],
    clue: "Tromsø lies far north of the Arctic Circle.",
    solution: "Tromsø sits 350 km inside the Arctic Circle. From late November to mid-January, the sun stays below the horizon all day and night. There was no sunset on 20 December for Anitha to watch."
  },
  {
    id: "a23",
    title: "Boiling in Leh",
    category: "science",
    difficulty: 2,
    setting: "Leh, Ladakh · 3,500 m height",
    story: "Travel vlogger Priya claims she was cooking in a Leh guesthouse when a rival’s camera bag was stolen in Chennai. She posts a video as proof. In it, an open steel vessel of water is bubbling at a full boil, and she dips a kitchen thermometer inside. “See? Exactly 100°C! Making hot tea right here in the high mountains!”",
    question: "How did police know the video was not shot in Leh?",
    options: [
      "At 3,500 m height water boils near 88°C, so boiling water couldn’t read 100°C",
      "Water cannot boil in open vessels at high hills — only inside pressure cookers",
      "Thin mountain air raises boiling point, so water boils around 115°C there",
      "Steel vessels cannot be kept on gas stoves in Ladakh’s thin mountain air"
    ],
    clue: "How does lower air pressure on high mountains affect water’s boiling temperature?",
    solution: "Lower air pressure high in the mountains lowers water’s boiling point — at Leh’s 3,500 m height, water boils around 88°C. Water boiling at 100°C proves the video was shot near sea level, not in Ladakh."
  },
  {
    id: "a24",
    title: "The Rusty Gold Coin",
    category: "science",
    difficulty: 1,
    setting: "Sowcarpet, Chennai · 1:00 PM",
    story: "A man named Adhavan brings a heavy coin to a Sowcarpet gold shop. “Pure 24-carat gold, my grandfather’s,” he says. “It was buried in our garden soil for forty years, which is why it got rusty.” The coin is rough and flaking with red-brown rust. The shopkeeper checks it under his bright lamp, then quietly calls the police about fake coins being sold in the market.",
    question: "How did the shopkeeper know the coin was fake?",
    options: [
      "Pure gold never rusts, so a flaking rusty coin cannot be 24-carat gold",
      "Gold buried for forty years turns dark black, never red-brown like rust",
      "Gold coins were never made in 24-carat purity because gold is too hard",
      "Soil in Chennai gardens is far too dry for any metal to rust underground"
    ],
    clue: "Which metal actually turns into red-brown rust?",
    solution: "Rust is iron oxide. Pure gold does not react with air or water and never rusts, even after centuries underground. A rusty “gold” coin is mostly iron with a thin fake coating."
  },
  {
    id: "a25",
    title: "Arctic Ice Photo",
    category: "science",
    difficulty: 1,
    setting: "Arctic Research Camp · 6:00 PM",
    story: "A weather station’s drone goes missing. Wildlife photographer Bala says he was out on the northern sea ice all day, far from the camp. “I got the photo of a lifetime — a huge polar bear chasing a group of penguins across the ice edge! Followed them for hours.” He promises to show the picture as soon as his camera battery warms up.",
    question: "How did the investigator know Bala was lying?",
    options: [
      "Wild penguins live only in the Southern Hemisphere, never in the Arctic",
      "Polar bears do not live near Arctic camps; they live only in Canada",
      "Penguins cannot walk on sea ice and spend their entire lives underwater",
      "Polar bears never chase penguins because they are far too small to hunt"
    ],
    clue: "Which pole of the Earth do penguins live near?",
    solution: "Polar bears live in the Arctic (north), while wild penguins live in the Southern Hemisphere (Antarctica and southern coasts). No wild polar bear has ever seen a penguin, so Bala’s story is fake."
  },
  {
    id: "a26",
    title: "Snowy Christmas",
    category: "science",
    difficulty: 1,
    setting: "Bondi Beach, Sydney · 26 December",
    story: "A beachside restaurant’s cash box is emptied on Christmas Day. Manager Lakshman says he stayed home with his family all day. “It was a proper white Christmas! Snow piled up everywhere in our backyard. My kids built a big snowman and threw snowballs till evening. I never went anywhere near the beach.”",
    question: "How did the police officer know he was lying?",
    options: [
      "December is peak summer in Sydney, and it never snows there on Christmas",
      "Snow in Sydney falls only on tall hills, never near beach suburbs like Bondi",
      "Any snow falling on Christmas morning always melts before noon in Sydney",
      "Families in Sydney are required to spend Christmas afternoon at the beach"
    ],
    clue: "Which season happens in Australia during December?",
    solution: "Australia is in the Southern Hemisphere, where December is hot summer — often above 25°C to 30°C in Sydney. A backyard covered in snow on Christmas Day is impossible there."
  },
  {
    id: "a27",
    title: "Walking Into Sunrise",
    category: "science",
    difficulty: 1,
    setting: "Mylapore, Chennai · 6:45 AM",
    story: "On a clear morning, just after sunrise, a flower stall is robbed. Delivery boy Kiran says he was walking far away. “I was walking straight east down the long road toward the temple. The sun had just risen, and my long shadow stretched out in front of me the whole way. I didn’t turn back once.”",
    question: "How did the inspector know he was lying?",
    options: [
      "Walking east at sunrise puts the sun ahead of him, so his shadow falls behind",
      "Shadows do not appear at all during the first hour after sunrise in Chennai",
      "At sunrise, human shadows are always tiny and short, never long and stretched",
      "Walking straight east at dawn makes a shadow fall straight to his left side"
    ],
    clue: "Where is the sun at sunrise, and which way does your shadow fall?",
    solution: "Right after sunrise, the sun is low in the east. Someone walking east faces directly toward the sun, so his shadow falls behind him, not in front of him — Kiran never took that walk."
  },
  {
    id: "a28",
    title: "Rainbow at Noon",
    category: "science",
    difficulty: 3,
    setting: "Besant Nagar Beach, Chennai · May, 12:15 PM",
    story: "A beach snack shop is robbed at noon. Lifeguard Muthu says he saw nothing because he was gazing out at the sea. “There was light rain over the waves, and a huge, bright rainbow — a full arch right above the water. The midday sun was shining almost straight overhead, making it super bright.” He smiles. “So beautiful, sir.”",
    question: "How did the inspector know he was lying?",
    options: [
      "A rainbow forms only when the sun is low; a midday overhead sun shows none",
      "Rainbows can form only over land trees, never above salty sea water",
      "Light rain showers never occur over the Bay of Bengal in the month of May",
      "A rainbow at noon would always be too pale to notice in bright daylight"
    ],
    clue: "Rainbows appear opposite the sun at a specific angle — what happens when the sun is straight above?",
    solution: "A rainbow forms around 42° from the point directly opposite the sun. When the sun is higher than 42° in the sky, the rainbow drops completely below the horizon. At noon with the sun overhead, no rainbow can appear above the sea."
  },
  {
    id: "a29",
    title: "The Missing Hour",
    category: "science",
    difficulty: 3,
    setting: "Manchester, UK · Last Sunday of March",
    story: "On the night British clocks move forward one hour for summer time, a restaurant is broken into. Watchman Raghu, a student from Coimbatore working part-time, says he knows the exact time. “I heard the front glass smash and immediately checked my phone — it showed 1:30 AM exact. Everything outside was dead silent.” Police verify his phone updates its time automatically from the mobile network.",
    question: "How did the detective know he was lying?",
    options: [
      "That night UK clocks jump from 1:00 straight to 2:00 AM, skipping 1:30 AM",
      "Mobile phones stop showing the time during a clock change until restarted",
      "UK clocks move backward that night, so 1:30 AM happened twice and can’t count",
      "In March, UK clocks always change at midnight, so his phone meant 2:30 AM"
    ],
    clue: "What happens to UK clocks at 1:00 AM on the night summer time begins?",
    solution: "When British Summer Time starts on the last Sunday of March, clocks skip straight from 1:00 AM to 2:00 AM. An automatic phone clock could never show 1:30 AM that night — Raghu made up checking it."
  },
  {
    id: "a30",
    title: "Moonlight on Deepavali",
    category: "science",
    difficulty: 2,
    setting: "West Masi Street, Madurai · Deepavali night",
    story: "On Deepavali night, a jeweller’s back door is broken open while the street bursts crackers. Neighbour Mohan blames a rival shopkeeper as the thief. “I saw him clearly from my house terrace. The street lights were off, but the full moon was shining so bright that I saw every detail of his face as he ran down the street.”",
    question: "How did the inspector know Mohan was lying?",
    options: [
      "Deepavali always falls on Amavasai, the new moon night, with no full moon",
      "Deepavali always falls on a full moon, but clouds hide Madurai every year",
      "Moonlight is always too weak to see a person’s face from any house terrace",
      "Cracker smoke on Deepavali night completely blocks the moon everywhere"
    ],
    clue: "Which moon phase always matches Deepavali night?",
    solution: "Deepavali is always celebrated on Amavasai — the dark new moon night, which is why oil lamps are lit against the darkness. There was no bright full moon for Mohan to see anyone’s face by."
  },
  {
    id: "a31",
    title: "An Hour at the Border",
    category: "science",
    difficulty: 3,
    setting: "Sunauli, India–Nepal border · 5:00 PM",
    story: "Smuggled luxury watches are caught inside a border godown. Lorry driver Ganesh from Namakkal says he wasn’t in India that afternoon. “I crossed the border into Nepal at 4 PM sharp. First thing I did was turn my wristwatch back one full hour to Nepal time, just like I always do. Then I drove ahead for tea.”",
    question: "How did the officer know he was lying?",
    options: [
      "Nepal time is 15 minutes ahead of India, not one full hour behind",
      "Nepal and India follow the exact same time zone, so no change is needed",
      "Nepal is a full hour ahead of India, so he should have set it one hour forward",
      "Drivers must hand over wristwatches at the border checkpost before crossing"
    ],
    clue: "Nepal has one of the world’s rarest time-zone differences from India.",
    solution: "Nepal runs on UTC+5:45 — just 15 minutes ahead of Indian Standard Time (UTC+5:30). A regular driver crossing the border would push his watch forward by 15 minutes, never back by one hour."
  },
  {
    id: "a32",
    title: "Tiger in Africa",
    category: "science",
    difficulty: 1,
    setting: "Maasai Mara, Kenya · 7:00 PM",
    story: "A safari resort safe is emptied in the afternoon. Guest Suresh says he was far away on a jungle drive for hours. “We tracked a huge wild Bengal tiger walking through the tall grass — bright orange stripes shining in the sun! Our driver said it’s the rarest sighting in all of Kenya.” He smiles and says his camera memory card got corrupted.",
    question: "How did the ranger know he was lying?",
    options: [
      "Wild tigers live only in Asia; there are no wild tigers anywhere in Africa",
      "Tigers sleep all afternoon and only walk around after midnight in darkness",
      "Bengal tigers live only inside thick caves and never walk through grass",
      "African lions chased all of Kenya’s tigers up into snowy mountains long ago"
    ],
    clue: "On which continent do wild tigers actually live?",
    solution: "Wild tigers are native only to Asia. Kenya has lions, leopards and cheetahs, but zero wild tigers — Suresh’s afternoon safari story is completely invented."
  }
]);
