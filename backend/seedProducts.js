const mongoose = require("mongoose");
require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const Product = require("./models/Product");

const products = [
  {
    name: "Linen Sofa Throw",
    price: 2800,
    room: "living-room",
    image: "/uploads/living.png",
    description: "A generously sized linen throw in a soft neutral tone — light enough for everyday use, textured enough to layer over any sofa.",
    stock: 15,
  },
  {
    name: "Brass Floor Lamp",
    price: 8500,
    room: "living-room",
    image: "/uploads/lamp.png",
    description: "A tall, slim floor lamp in warm unlacquered brass, designed to cast the kind of low golden light that makes a living room feel finished after dark.",
    stock: 6,
  },
  {
    name: "Linen Bedding Set",
    price: 6200,
    room: "bedroom",
    image: "/uploads/bedroom.png",
    description: "A duvet cover and two pillowcases in stonewashed linen — breathable, soft with every wash, and available in warm neutral tones.",
    stock: 10,
  },
  {
    name: "Bedside Ceramic Lamp",
    price: 3400,
    room: "bedroom",
    image: "/uploads/beddy.png",
    description: "A small ceramic table lamp with a linen shade, sized perfectly for a nightstand and warm enough for reading in bed.",
    stock: 12,
  },
  {
    name: "Copper Mixing Bowls (Set of 3)",
    price: 4200,
    room: "kitchen",
    image: "/uploads/kitchen.png",
    description: "Hand-hammered copper mixing bowls with brass handles — sturdy enough for daily prep, good-looking enough to leave out on the counter.",
    stock: 8,
  },
  {
    name: "Handmade Wooden Cutting Board",
    price: 1500,
    room: "kitchen",
    image: "/uploads/openkit.png",
    description: "A solid wood cutting board with a live edge and built-in handle — equally at home prepping vegetables or serving cheese at the table.",
    stock: 20,
  },
  {
    name: "Ceramic Dinner Set (Set of 4)",
    price: 5600,
    room: "dining-room",
    image: "/uploads/diningroom.png",
    description: "A four-place setting in matte ceramic with a slightly uneven, handmade edge — dinner plates, side plates, and bowls included.",
    stock: 9,
  },
  {
    name: "Linen Table Runner",
    price: 1800,
    room: "dining-room",
    image: "/uploads/dining.png",
    description: "A simple stonewashed linen table runner that softens any table setting without competing with your centerpiece.",
    stock: 18,
  },
  {
    name: "Outdoor Lantern Set",
    price: 3200,
    room: "balcony",
    image: "/uploads/balcony.png",
    description: "A set of two weatherproof metal-and-glass lanterns, sized for a balcony ledge or side table, built to hold a candle safely outdoors.",
    stock: 11,
  },
  {
    name: "Rattan Side Table",
    price: 4800,
    room: "balcony",
    image: "/uploads/balcony.png",
    description: "A lightweight woven rattan side table, easy to move around, sturdy enough to hold a drink, a plant, or a stack of books outdoors.",
    stock: 7,
  },
  {
    name: "Woven Outdoor Rug",
    price: 5200,
    room: "lawn",
    image: "/uploads/lawn.png",
    description: "A flatwoven, fade-resistant outdoor rug that holds up to sun and light rain while adding warmth to a garden seating area.",
    stock: 6,
  },
  {
    name: "Terracotta Planter Set",
    price: 2600,
    room: "lawn",
    image: "/uploads/lawn.png",
    description: "A set of three graduated terracotta planters with drainage holes, perfect for lining a garden path or grouping near a doorway.",
    stock: 14,
  },
 {
    name: "Warm String Light Set",
    price: 1900,
    room: "terrace",
    image: "/uploads/light set.png",
    description: "A 10-meter warm white string light set, weatherproof and dimmable, built to turn any terrace into an evening hangout spot.",
    stock: 22,
  },
  {
    name: "Outdoor Cushion Pair",
    price: 2400,
    room: "terrace",
    image: "/uploads/outdoor cushion.png",
    description: "A pair of water-resistant outdoor cushions in a warm neutral tone, sized to fit most standard terrace seating.",
    stock: 13,
  },
];

async function seed() {
  try {
  await mongoose.connect(process.env.MONGO_URI);
console.log("MongoDB Connected — seeding products...");

await Product.deleteMany({});
console.log("Old products cleared.");

await Product.insertMany(products);

    console.log(`✅ ${products.length} products added successfully!`);
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err.message);
    process.exit(1);
  }
}

seed();