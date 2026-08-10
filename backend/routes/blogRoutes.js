const express = require("express");
const router = express.Router();

const { getAllPosts, getPostBySlug, createPost, updatePost, deletePost } = require("../controllers/blogController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.get("/", getAllPosts);
router.get("/:slug", getPostBySlug);
router.post("/", protect, upload.single("image"), createPost);
router.put("/:slug", protect, upload.single("image"), updatePost);
router.delete("/:slug", protect, deletePost);

module.exports = router;
