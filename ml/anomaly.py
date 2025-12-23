import pandas as pd
from sklearn.ensemble import IsolationForest
import psycopg2

conn = psycopg2.connect(
    host="localhost",
    dbname="api_security",
    user="postgres",
    password="postgres"
)

df = pd.read_sql("""
SELECT ip, request_count, fail_rate
FROM traffic_metrics
""", conn)

if df.empty:
    print("No data for ML")
    exit()

model = IsolationForest(contamination=0.1, random_state=42)
scores = model.fit_predict(df[["request_count", "fail_rate"]])

df["anomaly_score"] = [1.0 if x == -1 else 0.0 for x in scores]

cur = conn.cursor()
cur.execute("DELETE FROM anomaly_scores")

for _, row in df.iterrows():
    cur.execute(
        "INSERT INTO anomaly_scores (ip, anomaly_score) VALUES (%s, %s)",
        (row["ip"], row["anomaly_score"])
    )

conn.commit()
conn.close()

print("Anomaly detection completed")
