# otto_etl_dag.py
from datetime import datetime
from airflow import DAG
from airflow.operators.python import PythonOperator
import sys
import os

# Add etl folder to Python path
PROJECT_DIR = os.path.join(os.path.dirname(__file__), "../etl")
sys.path.insert(0, PROJECT_DIR)

from load_otto_sample import run as load_otto_sample
from bronze_to_silver import run as bronze_to_silver
from silver_to_gold import run as silver_to_gold

default_args = {
    "owner": "abis",
    "depends_on_past": False,
    "start_date": datetime(2026, 1, 30),
    "retries": 1,
}

with DAG(
    dag_id="otto_etl_dag",
    default_args=default_args,
    schedule_interval="@daily",
    catchup=False,
    tags=["enterprise", "user_behavior", "otto"],
) as dag:

    load_task = PythonOperator(
        task_id="load_bronze",
        python_callable=load_otto_sample,
    )

    bronze_task = PythonOperator(
        task_id="bronze_to_silver",
        python_callable=bronze_to_silver,
    )

    gold_task = PythonOperator(
        task_id="silver_to_gold",
        python_callable=silver_to_gold,
    )

    load_task >> bronze_task >> gold_task
