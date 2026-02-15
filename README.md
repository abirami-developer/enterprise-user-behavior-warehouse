# Enterprise User Behavior Data Warehouse

End-to-end Data Engineering project using Airflow, SQL Server, and Power BI.

## Architecture

Raw JSON → Bronze → Silver → Gold → Power BI Dashboard

## Tech Stack

* Apache Airflow (orchestration)
* Python (ETL)
* SQL Server (warehouse)
* Power BI (analytics)

## Pipeline Flow

1. Load user behavior data into Bronze table
2. Clean & deduplicate into Silver
3. Aggregate metrics into Gold
4. Visualize in Power BI

## Key Features

* Airflow DAG orchestration
* SQL warehouse modeling
* Incremental ETL design
* Analytics dashboard

## How to Run

Start Airflow:

```
airflow webserver
airflow scheduler
```

Trigger DAG:

```
otto_etl_pipeline
```

## Dashboard

Power BI dashboard available in `/powerbi`

## Author

Abirami – Data Engineering Fresher
