import { pool } from "./db.js";

async function aggregate() {
  await pool.query(`
    INSERT INTO traffic_metrics (ip, window_start, request_count, fail_rate)
    SELECT
      ip,
      date_trunc('minute', timestamp),
      COUNT(*),
      SUM(CASE WHEN status >= 400 THEN 1 ELSE 0 END)::float / COUNT(*)
    FROM api_logs
    WHERE timestamp > NOW() - INTERVAL '1 minute'
    GROUP BY ip, date_trunc('minute', timestamp)
  `);

  console.log("Metrics aggregated");
}

aggregate().then(() => process.exit());
