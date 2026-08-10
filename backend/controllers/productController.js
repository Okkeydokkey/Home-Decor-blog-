const Product = require("../models/Product");

// @route  GET /api/products
// Optional query: ?room=kitchen
const getAllProducts = async (req, res) => {
  try {
    const { room } = req.query;
    const filter = room ? { room } : {};
    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route  GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route  POST /api/products   (protected)
const createProduct = async (req, res) => {
  try {
    const { name, price, room, description, stock } = req.body;

    if (!name || !price || !room || !description) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image is required." });
    }

    const product = await Product.create({
      name,
      price: Number(price),
      room,
      description,
      stock: Number(stock) || 0,
      image: `/uploads/${req.file.filename}`,
    });

    res.status(201).json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route  PUT /api/products/:id   (protected) — e.g. update stock/price
const updateProduct = async (req, res) => {
  try {
    const { name, price, room, description, stock } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (price) updateData.price = Number(price);
    if (room) updateData.room = room;
    if (description) updateData.description = description;
    if (stock !== undefined) updateData.stock = Number(stock);
    if (req.file) updateData.image = `/uploads/${req.file.filename}`;

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @route  DELETE /api/products/:id   (protected)
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
