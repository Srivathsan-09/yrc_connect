import express from "express";
import Pair from "../models/Pair.js";

const router = express.Router();

// Create an invite (pair)
router.post("/create", async (req, res) => {
  try {
    const { from, to, domain, questions } = req.body;
    const pair = await Pair.create({ from, to, domain, questions });
    return res.json({ ok: true, token: pair._id.toString() });
  } catch (e) {
    console.error("PAIR CREATE ERROR:", e);
    return res.status(500).json({ ok: false, error: e.message });
  }
});

// Load pair by token
router.get("/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const pair = await Pair.findById(token);
    if (!pair) return res.status(404).json({ ok: false, error: "Not found" });
    res.json({ ok: true, data: pair });
  } catch (e) {
    console.error("PAIR LOAD ERROR:", e);
    return res.status(500).json({ ok: false, error: e.message });
  }
});

// Submit answers into the SAME document
router.post("/:token/answer", async (req, res) => {
  try {
    const { token } = req.params;
    const { answers } = req.body; // [{question, answer}, ...]
    const updated = await Pair.findByIdAndUpdate(
      token,
      { answers, submittedAt: new Date() },
      { new: true }
    );
    if (!updated) return res.status(404).json({ ok: false, error: "Not found" });
    res.json({ ok: true });
  } catch (e) {
    console.error("PAIR ANSWER ERROR:", e);
    return res.status(500).json({ ok: false, error: e.message });
  }
});

export default router;
