const express = require("express")
const router = express.Router()
const Blog = require("../models/Blog")
const User = require("../models/User")
const { protect } = require("../middleware/authMiddleware")

// ─────────────────────────────────────────────────
// GET /api/blogs
// Optional query: ?author=username  → filter by user
// Optional query: ?category=Urban   → filter by category
// ─────────────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    const filter = {}

    // Filter by author username if provided
    if (req.query.author) {
      const user = await User.findOne({ username: req.query.author })
      if (!user) return res.json([]) // no user = no blogs
      filter.author = user._id
    }

    // Filter by category if provided
    if (req.query.category) {
      filter.category = req.query.category
    }

    const blogs = await Blog.find(filter)
      .populate("author", "name username")
      .sort({ createdAt: -1 })

    res.json(blogs)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error fetching blogs" })
  }
})

// ─────────────────────────────────────────────────
// GET /api/blogs/:id  → single blog
// ─────────────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)
      .populate("author", "name username")

    if (!blog) return res.status(404).json({ message: "Blog not found" })

    res.json(blog)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })
  }
})

// ─────────────────────────────────────────────────
// POST /api/blogs  → create blog (Protected)
// ─────────────────────────────────────────────────
router.post("/", protect, async (req, res) => {
  try {
    const { title, content, category, coverImage, tags } = req.body

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" })
    }

    const blog = await Blog.create({
      title,
      content,
      category: category || "General",
      coverImage: coverImage || "",
      tags: tags || [],
      author: req.user._id
    })

    const populated = await blog.populate("author", "name username")
    res.status(201).json(populated)

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error creating blog" })
  }
})

// ─────────────────────────────────────────────────
// PUT /api/blogs/:id  → update blog (Protected, owner only)
// ─────────────────────────────────────────────────
router.put("/:id", protect, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)

    if (!blog) return res.status(404).json({ message: "Blog not found" })

    // Only the author can edit
    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" })
    }

    const { title, content, category, coverImage, tags, pinned } = req.body

    blog.title      = title      ?? blog.title
    blog.content    = content    ?? blog.content
    blog.category   = category   ?? blog.category
    blog.coverImage = coverImage ?? blog.coverImage
    blog.tags       = tags       ?? blog.tags
    blog.pinned     = pinned     ?? blog.pinned

    await blog.save()
    res.json(blog)

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error updating blog" })
  }
})

// ─────────────────────────────────────────────────
// DELETE /api/blogs/:id  → delete blog (Protected, owner only)
// ─────────────────────────────────────────────────
router.delete("/:id", protect, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id)

    if (!blog) return res.status(404).json({ message: "Blog not found" })

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" })
    }

    await blog.deleteOne()
    res.json({ message: "Blog deleted successfully" })

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error deleting blog" })
  }
})

module.exports = router