import pyodbc

def get_connection():
    conn = pyodbc.connect(
        "DRIVER={ODBC Driver 17 for SQL Server};"
        "SERVER=127.0.0.1,1433;"
        "DATABASE=otto_dw;"
        "UID=sa;"
        "PWD=Abi@123;"
    )
    return conn
