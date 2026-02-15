import pyodbc
from tqdm import tqdm

def run():
    conn = pyodbc.connect(
        "DRIVER={ODBC Driver 17 for SQL Server};"
        "SERVER=localhost\\SQLEXPRESS;"
        "DATABASE=DataWarehouse;"
        "Trusted_Connection=yes;"
    )
    cursor = conn.cursor()

    # Ensure gold table exists
    cursor.execute("""
    IF OBJECT_ID('gold.session_summary', 'U') IS NULL
    CREATE TABLE gold.session_summary (
        session_id VARCHAR(50),
        total_events INT,
        last_event_time DATETIME
    )
    """)
    conn.commit()

    cursor.execute("SELECT TOP 1000 user_id AS session_id, event_time FROM silver.otto_events")
    rows = cursor.fetchall()

    for r in tqdm(rows, desc="Silver → Gold ETL"):
        cursor.execute("""
        MERGE gold.session_summary AS target
        USING (SELECT ? AS session_id, 1 AS total_events, ? AS last_event_time) AS source
        ON target.session_id = source.session_id
        WHEN MATCHED THEN 
            UPDATE SET total_events = target.total_events + 1, last_event_time = source.last_event_time
        WHEN NOT MATCHED THEN
            INSERT (session_id, total_events, last_event_time)
            VALUES (source.session_id, source.total_events, source.last_event_time);
        """, r.session_id, r.event_time)

    conn.commit()
    cursor.close()
    conn.close()
    print("✅ Silver → Gold ETL complete")
