import json
import pyodbc
from tqdm import tqdm

def run():
  
    conn = pyodbc.connect(
    "DRIVER={ODBC Driver 17 for SQL Server};"
    "SERVER=172.27.16.1;"
    "DATABASE=DataWarehouse;"
    "UID=sa;"
    "PWD=Abis@123;"
    "TrustServerCertificate=yes;"
    )

    cursor = conn.cursor()

    file_path = "data/raw/train_sample.jsonl"
    MAX_ROWS = 1000

    with open(file_path, "r") as f:
        for i, line in enumerate(tqdm(f, desc="Loading OTTO sample")):
            if i >= MAX_ROWS:
                break
            record = json.loads(line)
            session_id = record.get("session")

            for e in record.get("events", []):
                cursor.execute(
                    """
                    INSERT INTO bronze.otto_events
                    (event_time, event_type, user_id, product_id)
                    VALUES (?, ?, ?, ?)
                    """,
                    e.get("ts"),
                    e.get("type"),
                    session_id,
                    e.get("aid")
                )

    conn.commit()
    cursor.close()
    conn.close()
    print(f"✅ Loaded {MAX_ROWS} OTTO events into bronze.otto_events")
