const express = require("express")
const router = express.Router()

// ── THIS was the crash — googleAuth was missing from import ──
const { register, login, getMe, googleAuth } = require("../controllers/authController")
const { protect } = require("../middleware/authMiddleware")

router.post("/register", register)
router.post("/login",    login)
router.post("/google",   googleAuth)
router.get("/me",        protect, getMe)

module.exports = router