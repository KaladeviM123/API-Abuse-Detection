import express from "express";
import { logger } from "./middlewares/logger.js";
import { rateLimiter } from "./middlewares/rateLimiter.js";

const app = express();
app.use(express.json());
app.set("trust proxy", true);

// Order matters
app.use(rateLimiter);
app.use(logger);

// APIs
app.post("/login", (req, res) => {
  res.status(401).json({ message: "Invalid credentials" });
});

app.get("/search", (req, res) => {
  res.json({ results: [] });
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
