const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },

  // ── Profile Info ──────────────────────────────
  bio: {
    type: String,
    default: "",
    maxlength: 300
  },
  avatar: {
    type: String,        // URL to profile image (Cloudinary later)
    default: ""
  },
  coverImage: {
    type: String,        // URL to banner image
    default: ""
  },

  // ── Location & Civic Context ──────────────────
  city: {
    type: String,
    default: ""
  },
  state: {
    type: String,
    default: ""
  },

  // ── Social ────────────────────────────────────
  followers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],
  following: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }],

  // ── Gamification ─────────────────────────────
  reputationPoints: {
    type: Number,
    default: 0
  },
  badge: {
    type: String,
    enum: ["Citizen", "Reformer", "Champion", "Leader"],
    default: "Citizen"
  },

  // ── Role ─────────────────────────────────────
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  }

}, { timestamps: true })

module.exports = mongoose.model("User", userSchema)
