const express = require("express")
const router = express.Router()
const Blog = require("../models/Blog")
const { protect } = require("../middleware/authMiddleware")

// GET all blogs
router.get("/", async (req, res) => {
  const blogs = await Blog.find()
    .populate("author", "name")
    .sort({ createdAt: -1 })

  res.json(blogs)
})

// CREATE blog (Protected)
router.post("/", protect, async (req, res) => {
  const { title, content, category } = req.body

  const blog = await Blog.create({
    title,
    content,
    category,
    author: req.user._id
  })

  res.status(201).json(blog)
})

module.exports = router
