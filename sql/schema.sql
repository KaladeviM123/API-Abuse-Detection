CREATE TABLE api_logs (
  id SERIAL PRIMARY KEY,
  timestamp TIMESTAMP DEFAULT NOW(),
  ip TEXT,
  endpoint TEXT,
  method TEXT,
  status INT,
  response_time INT
);

CREATE TABLE traffic_metrics (
  ip TEXT,
  window_start TIMESTAMP,
  request_count INT,
  fail_rate FLOAT
);

CREATE TABLE anomaly_scores (
  ip TEXT,
  anomaly_score FLOAT
);
