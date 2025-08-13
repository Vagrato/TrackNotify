const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Public
router.post("/register", authController.register);
router.post("/login", authController.login);

// Protected
router.post("/logout", authController.logout);
router.get("/verify", authController.verifyToken);

module.exports = router;
