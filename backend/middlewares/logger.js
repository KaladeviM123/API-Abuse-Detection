import { pool } from "../db.js";

export const logger = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;

    pool.query(
      `INSERT INTO api_logs (ip, endpoint, method, status, response_time)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        req.ip,
        req.originalUrl,
        req.method,
        res.statusCode,
        duration
      ]
    ).catch(err => {
      console.error("Logger DB error:", err.message);
    });
  });

  next();
};
