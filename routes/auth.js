// routes/auth.js
// Authentication routes for login, logout, and registration

const express = require("express");
const router = express.Router();
const { isGuest } = require("../middleware/auth");
const authController = require("../controllers/authController");

router.get("/login", isGuest, authController.getLogin);
router.post("/login", isGuest, authController.postLogin);

router.get("/register", isGuest, authController.getRegister);
router.post("/register", isGuest, authController.postRegister);

router.get("/logout", authController.logout);

module.exports = router;
