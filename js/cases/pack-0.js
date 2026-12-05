/* Founding cases — the three that started it all. */
window.CASES = (window.CASES || []).concat([
  {
    id: "f01",
    title: "Sunset at Marina",
    category: "alibi",
    difficulty: 1,
    setting: "T. Nagar, Chennai · 6:00 PM",
    story: "A jewellery shop in T. Nagar is robbed at 6:00 PM sharp. Police catch a suspect an hour later, and he gives a confident excuse: “Sir, I wasn’t anywhere near T. Nagar! At 6:00 PM I was sitting alone on Marina Beach, looking straight at the sea, watching the orange sun slowly sink into the water.” The inspector smiles and takes out the handcuffs.",
    question: "How did the inspector catch the lie in two seconds?",
    options: [
      "Marina Beach faces east toward the Bay of Bengal — the sun never sets into that sea",
      "Marina Beach is closed to visitors every evening after 5:30 PM",
      "The sun always sets before 5:00 PM in Chennai throughout the year",
      "Nobody can see the sun in Chennai because of evening clouds"
    ],
    clue: "Think about which direction Marina Beach faces.",
    solution: "Marina Beach is on Tamil Nadu’s east coast, facing the Bay of Bengal. The sun sets in the west — behind the city, not into the sea. At Marina you can watch the sun rise from the water, never set into it."
  },
  {
    id: "f02",
    title: "Page 67",
    category: "alibi",
    difficulty: 2,
    setting: "Coffee shop, Anna Nagar, Chennai · 2:00 PM",
    story: "A company server is hacked at 2:00 PM. The main suspect swears: “Bro, I wasn’t even near a laptop! I was at a coffee shop reading a normal printed storybook from 1:30 to 3:00. Right at 2:00 I folded my coffee bill, placed it as a bookmark between pages 67 and 68, stepped out for a quick call, and came back!” The inspector shakes his head: “Nice try — that’s impossible.”",
    question: "What gave the suspect away?",
    options: [
      "Pages 67 and 68 are the front and back of the same sheet of paper",
      "A printed storybook always has blank pages between 67 and 68",
      "Coffee shops print bills on thin paper that can never be folded",
      "Nobody could read 67 pages of a book in just thirty minutes"
    ],
    clue: "Imagine one single sheet of paper in a printed book. What numbers are printed on its two sides?",
    solution: "In any normal printed book, odd-numbered pages are on the right side and the very next even page is printed on the back of that exact same sheet. Pages 67 and 68 are two sides of one paper — nothing can be kept “between” them."
  },
  {
    id: "f03",
    title: "The Circled Calendar",
    category: "message",
    difficulty: 2,
    setting: "Boat Club Road, Chennai · Late evening",
    story: "A rich tech company owner is found dead in his locked study room. No lock was broken. On his table lies a full-year calendar, and the numbers 7, 8, 9, 10, 11 are quickly circled in pen near his hand. Four people visited his room that day: Karthik, his business partner; David, his lawyer; Jason, his security chief; and Bala, his nephew. One look at the circles and the inspector arrests the killer.",
    question: "Who killed him?",
    options: ["Jason", "Karthik", "David", "Bala"],
    clue: "It is a full-year calendar — those numbers stand for months, not dates.",
    solution: "On a yearly calendar, numbers 7 to 11 stand for the months: July, August, September, October and November. Their first letters spell J-A-S-O-N — Jason."
  }
]);
