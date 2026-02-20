const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

// ── CORS — must be FIRST before anything else ─────────────────
app.use(cors({
  origin: "http://localhost:3000",   // your Next.js frontend
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}))

// ── Body Parser ───────────────────────────────────────────────
app.use(express.json())

// ── MongoDB Connection ────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err))

// ── Health Check ──────────────────────────────────────────────
app.get("/", (req, res) => {
  res.send("Civic Revolution API Running ✅")
})

// ── Routes — all BEFORE app.listen ───────────────────────────
app.use("/api/auth",  require("./routes/authRoutes"))
app.use("/api/blogs", require("./routes/blogRoutes"))
app.use("/api/users", require("./routes/userRoutes"))

// ── 404 Handler ───────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` })
})

// ── Global Error Handler ──────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("Server Error:", err.stack)
  res.status(500).json({ message: "Internal server error" })
})

// ── Start Server ──────────────────────────────────────────────
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})