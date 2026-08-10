const express = require("express");
const router = express.Router();

const {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} = require("../controllers/orderController");
const { protect } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");
const { createOrderValidation } = require("../validators/orderValidator");

router.post("/", createOrderValidation, validateRequest, createOrder);
router.get("/", protect, getAllOrders);
router.get("/:id", getOrderById);
router.put("/:id/status", protect, updateOrderStatus);

module.exports = router;
