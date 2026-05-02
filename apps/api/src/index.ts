import express from "express";
import cors from "cors";
import "dotenv/config";
import { auth } from "./lib/auth";
import { createServerAdapter } from "@whatwg-node/server";
import { authenticationHandler } from "./routes/auth.router";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

export const handler = createServerAdapter(auth.handler);

// ✅ NO wildcard, no pattern issues
app.use("/api/auth", authenticationHandler);

// put JSON AFTER auth
app.use(express.json());

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});