import { redis } from "../redis.js";

export const rateLimiter = async (req, res, next) => {
  const ip = req.ip;

  // Check temporary block
  const blocked = await redis.exists(`block:${ip}`);
  if (blocked) {
    return res.status(429).json({ error: "IP temporarily blocked" });
  }

  const key = `rate:${ip}:${req.path}`;
  const count = await redis.incr(key);

  if (count === 1) {
    await redis.expire(key, 60); // 1 minute window
  }

  const limit = req.path === "/login" ? 5 : 60;

  if (count > limit) {
    // Temporary block for repeated abuse
    await redis.setex(`block:${ip}`, 600, "1"); // 10 min
    return res.status(429).json({ error: "Rate limit exceeded" });
  }

  next();
};
