import pyodbc
from tqdm import tqdm
from datetime import datetime, timezone

def run():
    conn = pyodbc.connect(
        "DRIVER={ODBC Driver 17 for SQL Server};"
        "SERVER=localhost\\SQLEXPRESS;"
        "DATABASE=DataWarehouse;"
        "Trusted_Connection=yes;"
    )
    cursor = conn.cursor()

    cursor.execute("SELECT TOP 1000 user_id, event_time, event_type, product_id FROM bronze.otto_events")
    rows = cursor.fetchall()

    insert_sql = """
    INSERT INTO silver.otto_events
    (user_id, event_time, event_type, product_id)
    VALUES (?, ?, ?, ?)
    """
    for r in tqdm(rows, desc="Bronze → Silver ETL"):
        dt = datetime.fromtimestamp(int(r.event_time)/1000, tz=timezone.utc)
        cursor.execute(insert_sql, r.user_id, dt, r.event_type, r.product_id)

    conn.commit()
    cursor.close()
    conn.close()
    print("✅ Bronze → Silver ETL complete")
