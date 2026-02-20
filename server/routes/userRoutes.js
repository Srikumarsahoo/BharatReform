const express = require("express")
const router = express.Router()
const User = require("../models/User")
const { protect } = require("../middleware/authMiddleware")

// ─────────────────────────────────────────────────
// GET /api/users/:username  → public profile
// ─────────────────────────────────────────────────
router.get("/:username", async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username })
      .select("-password -email")     // never expose password or email publicly

    if (!user) return res.status(404).json({ message: "User not found" })

    res.json(user)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })
  }
})

// ─────────────────────────────────────────────────
// PUT /api/users/profile  → update own profile (Protected)
// ─────────────────────────────────────────────────
router.put("/profile", protect, async (req, res) => {
  try {
    const { name, bio, avatar, coverImage, city, state } = req.body

    const user = await User.findById(req.user._id)
    if (!user) return res.status(404).json({ message: "User not found" })

    user.name        = name        ?? user.name
    user.bio         = bio         ?? user.bio
    user.avatar      = avatar      ?? user.avatar
    user.coverImage  = coverImage  ?? user.coverImage
    user.city        = city        ?? user.city
    user.state       = state       ?? user.state

    await user.save()

    // Return user without password
    const updated = await User.findById(user._id).select("-password")
    res.json(updated)

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error updating profile" })
  }
})

// ─────────────────────────────────────────────────
// POST /api/users/:username/follow  → follow/unfollow (Protected)
// ─────────────────────────────────────────────────
router.post("/:username/follow", protect, async (req, res) => {
  try {
    const targetUser = await User.findOne({ username: req.params.username })
    const currentUser = await User.findById(req.user._id)

    if (!targetUser) return res.status(404).json({ message: "User not found" })
    if (targetUser._id.toString() === currentUser._id.toString()) {
      return res.status(400).json({ message: "You cannot follow yourself" })
    }

    const isFollowing = currentUser.following.includes(targetUser._id)

    if (isFollowing) {
      // Unfollow
      currentUser.following = currentUser.following.filter(
        (id) => id.toString() !== targetUser._id.toString()
      )
      targetUser.followers = targetUser.followers.filter(
        (id) => id.toString() !== currentUser._id.toString()
      )
    } else {
      // Follow
      currentUser.following.push(targetUser._id)
      targetUser.followers.push(currentUser._id)
    }

    await currentUser.save()
    await targetUser.save()

    res.json({
      following: !isFollowing,
      followersCount: targetUser.followers.length
    })

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router