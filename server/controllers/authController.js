const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

// ─────────────────────────────────────────────────────────────
// Helper: generate JWT
// ─────────────────────────────────────────────────────────────
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: "30d" }
  )
}

// ─────────────────────────────────────────────────────────────
// Helper: auto-generate unique username from full name
// ─────────────────────────────────────────────────────────────
const generateUsername = async (name) => {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "")

  let username = base
  let count = 1

  while (await User.findOne({ username })) {
    username = `${base}${count}`
    count++
  }

  return username
}

// ─────────────────────────────────────────────────────────────
// REGISTER
// ─────────────────────────────────────────────────────────────
const register = async (req, res) => {
  try {
    const { name, email, password, city, state } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" })
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" })
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() })
    if (existingUser) {
      return res.status(400).json({ message: "An account with this email already exists" })
    }

    const username = await generateUsername(name)

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const user = await User.create({
      name,
      username,
      email:    email.toLowerCase(),
      password: hashedPassword,
      city:     city  || "",
      state:    state || ""
    })

    res.status(201).json({
      token: generateToken(user._id),
      user: {
        _id:              user._id,
        name:             user.name,
        username:         user.username,
        email:            user.email,
        city:             user.city,
        bio:              user.bio,
        avatar:           user.avatar,
        badge:            user.badge,
        reputationPoints: user.reputationPoints,
        createdAt:        user.createdAt
      }
    })

  } catch (error) {
    console.error("Register error:", error)
    res.status(500).json({ message: "Server error during registration" })
  }
}

// ─────────────────────────────────────────────────────────────
// LOGIN
// ─────────────────────────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" })
    }

    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" })
    }

    // ── Block Google-only accounts from password login ────────
    if (user.password === "GOOGLE_OAUTH") {
      return res.status(401).json({
        message: "This account uses Google sign-in. Please click 'Sign in with Google'."
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" })
    }

    res.json({
      token: generateToken(user._id),
      user: {
        _id:              user._id,
        name:             user.name,
        username:         user.username,
        email:            user.email,
        city:             user.city,
        bio:              user.bio,
        avatar:           user.avatar,
        badge:            user.badge,
        reputationPoints: user.reputationPoints,
        createdAt:        user.createdAt
      }
    })

  } catch (error) {
    console.error("Login error:", error)
    res.status(500).json({ message: "Server error during login" })
  }
}

// ─────────────────────────────────────────────────────────────
// GET ME (Protected)
// ─────────────────────────────────────────────────────────────
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password")
    if (!user) return res.status(404).json({ message: "User not found" })
    res.json(user)
  } catch (error) {
    console.error("GetMe error:", error)
    res.status(500).json({ message: "Server error" })
  }
}

// ─────────────────────────────────────────────────────────────
// GOOGLE AUTH
// ─────────────────────────────────────────────────────────────
const googleAuth = async (req, res) => {
  try {
    const { name, email, avatar } = req.body

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email required" })
    }

    let user = await User.findOne({ email: email.toLowerCase() })

    if (user) {
      // Update avatar if they didn't have one
      if (avatar && !user.avatar) {
        user.avatar = avatar
        await user.save()
      }

      return res.json({
        token: generateToken(user._id),
        user: {
          _id:              user._id,
          name:             user.name,
          username:         user.username,
          email:            user.email,
          avatar:           user.avatar,
          city:             user.city,
          bio:              user.bio,
          badge:            user.badge,
          reputationPoints: user.reputationPoints,
        }
      })
    }

    // New Google user — create account
    const username = await generateUsername(name)

    user = await User.create({
      name,
      username,
      email:    email.toLowerCase(),
      password: "GOOGLE_OAUTH",
      avatar:   avatar || "",
      city:     ""
    })

    res.status(201).json({
      token: generateToken(user._id),
      user: {
        _id:              user._id,
        name:             user.name,
        username:         user.username,
        email:            user.email,
        avatar:           user.avatar,
        city:             user.city,
        bio:              user.bio,
        badge:            user.badge,
        reputationPoints: user.reputationPoints,
      }
    })

  } catch (error) {
    console.error("Google auth error:", error)
    res.status(500).json({ message: "Server error during Google authentication" })
  }
}

// ─────────────────────────────────────────────────────────────
// EXPORTS — all 4 functions must be here
// ─────────────────────────────────────────────────────────────
module.exports = { register, login, getMe, googleAuth }