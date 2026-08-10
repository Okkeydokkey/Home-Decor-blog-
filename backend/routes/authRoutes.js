const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");
const { signup, login, getMe, changePassword } = require("../controllers/authController");
const { signupValidation, loginValidation, changePasswordValidation } = require("../validators/authValidator");

router.post("/signup", ...signupValidation, validateRequest, signup);
router.post("/login", ...loginValidation, validateRequest, login);
router.get("/me", protect, getMe);
router.put("/change-password", protect, changePasswordValidation, validateRequest, changePassword);
module.exports = router;
