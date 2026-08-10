const mongoose = require("mongoose");

const ROOM_OPTIONS = [
  "living-room",
  "bedroom",
  "kitchen",
  "dining-room",
  "balcony",
  "lawn",
  "terrace",
];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    room: {
      type: String,
      enum: ROOM_OPTIONS,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
