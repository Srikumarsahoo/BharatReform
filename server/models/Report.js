const mongoose = require("mongoose")

const reportSchema = new mongoose.Schema({
  image: String,
  description: String,
  category: String,
  location: String,
  city: String,
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  upvotes: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["reported", "verified", "resolved"],
    default: "reported"
  }
}, { timestamps: true })

module.exports = mongoose.model("Report", reportSchema)
