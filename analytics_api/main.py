from fastapi import FastAPI
from db import get_connection

app = FastAPI()

@app.get("/kpis")
def get_kpis():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM dbo.gold_user_metrics")
    total_users = cursor.fetchone()[0]

    cursor.execute("SELECT SUM(total_events) FROM dbo.gold_user_metrics")
    total_events = cursor.fetchone()[0]

    conn.close()

    return {
        "total_users": total_users,
        "total_events": total_events
    }