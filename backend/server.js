import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import pairRoutes from "./routes/pair.js";

// Load environment variables from .env file
dotenv.config();

const app = express();

// --- CRITICAL: Configure CORS ---
// This allows your frontend (on a different domain) to make requests
// to this backend.
// app.use(cors({
//   origin: "*" // For development. 
//   // For production, change to your frontend's URL:
//   // origin: "https://your-frontend-domain.com" 
// }));

app.use(express.json({ limit: "1mb" }));

// ---- MongoDB ----
const MONGODB_URI = process.env.MONGODB_URI; // Loads from .env
mongoose.connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(e => console.error(e));

// ---- API ----
// All your API routes are already prefixed with /api
app.use("/api/pair", pairRoutes);

// ---- (Static Frontend section is GONE) ----

const PORT = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));