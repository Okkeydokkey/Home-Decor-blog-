// src/data/featuredPosts.js

import goldenHour from "../assets/golden hour.png";
import bedroom from "../assets/bedroom.png";
import dining from "../assets/dining.png";

const featuredPosts = [
  {
    slug: "golden-hour-every-hour",
    title: "Golden Hour, Every Hour",
    tag: "Living Room",
    space: "living-room",
    img: goldenHour,
    excerpt:
      "How warm brass fixtures and linen drapes turn ordinary afternoon light into something worth staying home for.",
    content: [
      "There's a specific kind of light that makes even an ordinary living room look finished — warm, low, and golden, the kind that shows up right before sunset.",
      "Brass fixtures and unlacquered metals catch that light instead of reflecting it harshly, which is why warm-toned hardware reads so much cozier than cool chrome.",
      "Linen drapes do double duty — they soften the same golden light rather than blocking it, so the glow spreads across the room instead of stopping at the window.",
      "You don't need a view or perfect timing to get this effect daily. Warm bulbs, brass accents, and linen in the right spots recreate that hour any time you switch on the lamps.",
    ],
  },
  {
    slug: "the-case-for-a-reading-nook",
    title: "The Case for a Reading Nook",
    tag: "Bedroom",
    space: "bedroom",
    img: bedroom,
    excerpt:
      "A worn armchair, a low lamp and one good rug — the quiet corner every bedroom deserves.",
    content: [
      "Every bedroom has one corner that's doing nothing — and it's usually the best spot for a reading nook, even if it's barely big enough for a chair.",
      "You need less than you think: one worn, comfortable armchair, a low side table, and a lamp with warm, dim light are the entire list.",
      "A good rug underneath does more than warmth — it visually separates the nook from the rest of the room, so it reads as its own quiet space.",
      "Skip the shelf of unread books for display. The best reading nooks look used, not staged — a single book left open on the arm says more than a styled stack ever will.",
    ],
  },
  {
    slug: "set-the-table-like-you-mean-it",
    title: "Set the Table Like You Mean It",
    tag: "living-room",
    space: "living-room",
    img: dining,
    excerpt:
      "Terracotta plates, mismatched candles and a table that asks people to linger a little longer.",
    content: [
      "A table set with intention doesn't need to match — terracotta plates next to plain white ones, mismatched candle heights, and a runner instead of a full cloth all work together if the colors agree.",
      "Candlelight is the one non-negotiable. Even on an ordinary weeknight, two or three lit candles instantly change a table from 'set' to 'set for something.'",
      "Leave a little mess on purpose — a half-poured carafe, a bowl passed mid-table — a table that looks slightly in-use feels more inviting than one arranged for a photo.",
      "The real goal isn't a perfect table, it's one that asks people to stay a while longer after the food is gone.",
    ],
  },
];

export default featuredPosts;
