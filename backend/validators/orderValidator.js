const { body } = require("express-validator");

const createOrderValidation = [
  body("customerName")
    .trim()
    .notEmpty()
    .withMessage("Name is required."),

  body("customerEmail")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Please enter a valid email address.")
    .normalizeEmail(),

  body("customerPhone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required."),

  body("shippingAddress")
    .trim()
    .notEmpty()
    .withMessage("Shipping address is required."),

  body("items")
    .isArray({ min: 1 })
    .withMessage("Your cart is empty."),

  body("items.*.productId")
    .notEmpty()
    .withMessage("Each item must have a product ID."),

  body("items.*.quantity")
    .isInt({ min: 1 })
    .withMessage("Each item must have a valid quantity."),
];

module.exports = { createOrderValidation };
