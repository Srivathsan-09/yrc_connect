import mongoose from "mongoose";

const PairSchema = new mongoose.Schema({
  from: String,
  to: String,
  domain: String,
  questions: [String],
  // answers saved in SAME document (as you wanted)
  answers: [
    { question: String, answer: String }
  ],
  createdAt: { type: Date, default: Date.now },
  submittedAt: Date
});

export default mongoose.model("Pair", PairSchema);
