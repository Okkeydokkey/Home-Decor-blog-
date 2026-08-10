const BlogPost = require("../models/BlogPost");

function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}


const getAllPosts = async (req, res) => {
  try {
    const { space } = req.query;
    const filter = space ? { space } : {};
    const posts = await BlogPost.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, posts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


const getPostBySlug = async (req, res) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug });
    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }
    res.status(200).json({ success: true, post });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const createPost = async (req, res) => {
  try {
    const { title, tag, space, content, featured } = req.body;

    if (!title || !content) {
      return res.status(400).json({ success: false, message: "Title and content are required." });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image is required." });
    }

    const slug = `${slugify(title)}-${Date.now().toString().slice(-5)}`;

    const paragraphs = content
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const post = await BlogPost.create({
      slug,
      title,
      tag: tag || "Journal",
      space: space || null,
      featured: featured === "true" || featured === true,
      image: `/uploads/${req.file.filename}`,
      content: paragraphs,
      author: req.user ? req.user._id : null,
    });

    res.status(201).json({ success: true, post });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


const updatePost = async (req, res) => {
  try {
    const { title, tag, space, content, featured } = req.body;

    const updateData = {};
    if (title) updateData.title = title;
    if (tag) updateData.tag = tag;
    if (space !== undefined) updateData.space = space || null;
    if (featured !== undefined) updateData.featured = featured === "true" || featured === true;
    if (content) {
      updateData.content = content
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean);
    }
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const post = await BlogPost.findOneAndUpdate(
      { slug: req.params.slug },
      updateData,
      { new: true, runValidators: true }
    );

    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }

    res.status(200).json({ success: true, post });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


const deletePost = async (req, res) => {
  try {
    const post = await BlogPost.findOneAndDelete({ slug: req.params.slug });
    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found" });
    }
    res.status(200).json({ success: true, message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getAllPosts, getPostBySlug, createPost, updatePost, deletePost };
