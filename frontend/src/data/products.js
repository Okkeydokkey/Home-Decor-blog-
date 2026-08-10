// src/data/products.js
//
// Sample/placeholder products — reusing existing room photos from src/assets.
// Jab aapke asal products/pics aa jayen, bas is file mein har object update
// kar dena: name, price, image (import path), description, stock.
// "room" field wahi 7 values use karta hai jo Spaces page mein hain, taake
// dono sections consistent rahein: living-room, bedroom, kitchen,
// dining-room, balcony, lawn, terrace.

import livingRoom from "../assets/living.png";
import goldenHour from "../assets/golden hour.png";
import bedroom from "../assets/bedroom.png";
import beddy from "../assets/beddy.png";
import kitchen from "../assets/kitchen.png";
import openKitchen from "../assets/openkit.png";
import diningRoom from "../assets/diningroom.png";
import dining from "../assets/dining.png";
import balcony from "../assets/balcony.png";
import lawn from "../assets/lawn.png";

const products = [
  {
    id: "linen-sofa-throw",
    name: "Linen Sofa Throw",
    price: 2800,
    room: "living-room",
    image: livingRoom,
    description:
      "A generously sized linen throw in a soft neutral tone — light enough for everyday use, textured enough to layer over any sofa.",
    stock: 15,
  },
  {
    id: "brass-floor-lamp",
    name: "Brass Floor Lamp",
    price: 8500,
    room: "living-room",
    image: goldenHour,
    description:
      "A tall, slim floor lamp in warm unlacquered brass, designed to cast the kind of low golden light that makes a living room feel finished after dark.",
    stock: 6,
  },
  {
    id: "linen-bedding-set",
    name: "Linen Bedding Set",
    price: 6200,
    room: "bedroom",
    image: bedroom,
    description:
      "A duvet cover and two pillowcases in stonewashed linen — breathable, soft with every wash, and available in warm neutral tones.",
    stock: 10,
  },
  {
    id: "bedside-ceramic-lamp",
    name: "Bedside Ceramic Lamp",
    price: 3400,
    room: "bedroom",
    image: beddy,
    description:
      "A small ceramic table lamp with a linen shade, sized perfectly for a nightstand and warm enough for reading in bed.",
    stock: 12,
  },
  {
    id: "copper-mixing-bowls",
    name: "Copper Mixing Bowls (Set of 3)",
    price: 4200,
    room: "kitchen",
    image: kitchen,
    description:
      "Hand-hammered copper mixing bowls with brass handles — sturdy enough for daily prep, good-looking enough to leave out on the counter.",
    stock: 8,
  },
  {
    id: "wooden-cutting-board",
    name: "Handmade Wooden Cutting Board",
    price: 1500,
    room: "kitchen",
    image: openKitchen,
    description:
      "A solid wood cutting board with a live edge and built-in handle — equally at home prepping vegetables or serving cheese at the table.",
    stock: 20,
  },
  {
    id: "ceramic-dinner-set",
    name: "Ceramic Dinner Set (Set of 4)",
    price: 5600,
    room: "dining-room",
    image: diningRoom,
    description:
      "A four-place setting in matte ceramic with a slightly uneven, handmade edge — dinner plates, side plates, and bowls included.",
    stock: 9,
  },
  {
    id: "linen-table-runner",
    name: "Linen Table Runner",
    price: 1800,
    room: "dining-room",
    image: dining,
    description:
      "A simple stonewashed linen table runner that softens any table setting without competing with your centerpiece.",
    stock: 18,
  },
  {
    id: "outdoor-lantern-set",
    name: "Outdoor Lantern Set",
    price: 3200,
    room: "balcony",
    image: balcony,
    description:
      "A set of two weatherproof metal-and-glass lanterns, sized for a balcony ledge or side table, built to hold a candle safely outdoors.",
    stock: 11,
  },
  {
    id: "rattan-side-table",
    name: "Rattan Side Table",
    price: 4800,
    room: "balcony",
    image: balcony,
    description:
      "A lightweight woven rattan side table, easy to move around, sturdy enough to hold a drink, a plant, or a stack of books outdoors.",
    stock: 7,
  },
  {
    id: "woven-outdoor-rug",
    name: "Woven Outdoor Rug",
    price: 5200,
    room: "lawn",
    image: lawn,
    description:
      "A flatwoven, fade-resistant outdoor rug that holds up to sun and light rain while adding warmth to a garden seating area.",
    stock: 6,
  },
  {
    id: "terracotta-planter-set",
    name: "Terracotta Planter Set",
    price: 2600,
    room: "lawn",
    image: lawn,
    description:
      "A set of three graduated terracotta planters with drainage holes, perfect for lining a garden path or grouping near a doorway.",
    stock: 14,
  },
  {
    id: "string-light-set",
    name: "Warm String Light Set",
    price: 1900,
    room: "terrace",
    image: goldenHour,
    description:
      "A 10-meter warm white string light set, weatherproof and dimmable, built to turn any terrace into an evening hangout spot.",
    stock: 22,
  },
  {
    id: "outdoor-cushion-pair",
    name: "Outdoor Cushion Pair",
    price: 2400,
    room: "terrace",
    image: goldenHour,
    description:
      "A pair of water-resistant outdoor cushions in a warm neutral tone, sized to fit most standard terrace seating.",
    stock: 13,
  },
];

export default products;
