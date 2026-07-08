import "dotenv/config"
import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import Contact from "./models/Contact.js"

const app = express()
const PORT = process.env.PORT || 5001
const MONGODB_URI = process.env.MONGODB_URI

app.use(cors())
app.use(express.json())

/* ------------------------------------------------------------------ */
/* MongoDB connection (with graceful in-memory fallback for preview)  */
/* ------------------------------------------------------------------ */
let dbReady = false
const memoryStore = []

async function connectDB() {
  if (!MONGODB_URI) {
    console.warn(
      "[v0] MONGODB_URI not set — using in-memory store. Add MONGODB_URI in Project Settings > Vars to persist submissions.",
    )
    return
  }
  try {
    await mongoose.connect(MONGODB_URI)
    dbReady = true
    console.log("[v0] Connected to MongoDB")
  } catch (err) {
    console.error("[v0] MongoDB connection failed, falling back to in-memory store:", err.message)
  }
}
connectDB()

function isValidEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/* ------------------------------------------------------------------ */
/* Routes                                                             */
/* ------------------------------------------------------------------ */
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, db: dbReady ? "mongodb" : "memory" })
})

app.post("/api/contact", async (req, res) => {
  try {
    const { fullName, email, inquiryType, message } = req.body || {}

    if (!fullName || !fullName.trim()) {
      return res.status(400).json({ error: "Please provide your full name." })
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "Please provide a valid email address." })
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Please include a message." })
    }

    const payload = {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      inquiryType: inquiryType || "General Inquiry",
      message: message.trim(),
    }

    if (dbReady) {
      const doc = await Contact.create(payload)
      return res.status(201).json({ ok: true, id: doc._id })
    }

    memoryStore.push({ ...payload, _id: String(Date.now()), createdAt: new Date() })
    return res.status(201).json({ ok: true, id: memoryStore.at(-1)._id, note: "stored in-memory" })
  } catch (err) {
    console.error("[v0] /api/contact error:", err.message)
    return res.status(500).json({ error: "Something went wrong. Please try again." })
  }
})

// Simple read endpoint (useful for verifying submissions)
app.get("/api/contact", async (_req, res) => {
  try {
    if (dbReady) {
      const items = await Contact.find().sort({ createdAt: -1 }).limit(50).lean()
      return res.json({ items })
    }
    return res.json({ items: [...memoryStore].reverse() })
  } catch (err) {
    return res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`[v0] API server running on http://localhost:${PORT}`)
})
