import { pool } from "./db.js";
import { redis } from "./redis.js";

async function evaluate() {
  const { rows } = await pool.query(`
    SELECT t.ip, t.fail_rate, a.anomaly_score
    FROM traffic_metrics t
    JOIN anomaly_scores a USING (ip)
  `);

  for (const row of rows) {
    if (row.anomaly_score > 0.8 && row.fail_rate > 0.3) {
      await redis.setex(`block:${row.ip}`, 600, "1");
      console.log(`Blocked IP: ${row.ip}`);
    }
  }
}

evaluate().then(() => process.exit());
