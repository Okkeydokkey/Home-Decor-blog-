const mongoose = require("mongoose");

const SPACE_OPTIONS = [
  "living-room",
  "bedroom",
  "kitchen",
  "dining-room",
  "balcony",
  "lawn",
  "terrace",
  null,
];

const blogPostSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    tag: {
      type: String,
      trim: true,
      default: "Journal",
    },
    space: {
      type: String,
      enum: SPACE_OPTIONS,
      default: null,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    image: {
      type: String,
      required: true,
    },
    content: {
      type: [String],
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BlogPost", blogPostSchema);
