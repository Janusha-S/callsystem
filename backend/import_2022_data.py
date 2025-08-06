import pandas as pd
import psycopg2
from psycopg2.extras import execute_values

# --- PostgreSQL DB Config ---
DB_HOST = "localhost"
DB_NAME = "call_log_system"
DB_USER = "postgres"
DB_PASS = "Janu20sha"
DB_PORT = 5432

# --- Load Excel File ---
excel_file = "2022data.xlsx"  # ✅ Your correct file
df = pd.read_excel(excel_file)

# --- Clean Column Names ---
df.columns = df.columns.str.strip().str.lower().str.replace(' ', '_').str.replace('-', '_')
# Drop rows where 'date' or 'handover_date' is clearly invalid (like 'Returned')
df = df[~df['date'].astype(str).str.contains('returned', case=False, na=False)]
df = df[~df['handover_date'].astype(str).str.contains('returned', case=False, na=False)]

# --- Rename Columns if needed ---
df.rename(columns={
    'serial_number': 'serial_number',
    'remark1': 'remark'
}, inplace=True)

# --- Auto Assign Company ID based on customer_name ---
def assign_company_id(name):
    name = str(name).lower()
    if "mas" in name or "unichela" in name or "linea" in name or "bodyline" in name or "twinery" in name:
        return 1
    elif "united motors" in name:
        return 4
    elif "icbt" in name:
        return 2
    elif "pership" in name:
        return 3
    elif "cargills" in name:
        return 25
    elif "aitken spence" in name:
        return 7
    elif "aramex" in name:
        return 24
    elif "weerodara" in name:
        return 28
    elif "lion brewery" in name:
        return 26
    elif "cdb" in name:
        return 9
    elif "lolc" in name:
        return 10
    elif "wm mendis" in name or "w.m.mendis" in name:
        return 27
    elif "brown" in name:
        return 10
    elif "amante" in name:
        return 12
    elif "double yumm" in name:
        return 13
    elif "prima" in name:
        return 11
    elif "british school" in name:
        return 14
    elif "dimo" in name:
        return 17
    elif "hayleys" in name:
        return 19
    elif "cic" in name:
        return 5
    elif "allianze" in name:
        return 20
    elif "slt" in name:
        return 23
    elif "siam city" in name:
        return 22
    elif "seeingo" in name:
        return 29
    else:
        return None

df['company_id'] = df['customer_name'].apply(assign_company_id)

# --- Add remark_seen if missing ---
if 'remark_seen' not in df.columns:
    df['remark_seen'] = False

# --- Drop rows with all NaNs ---
df.dropna(how='all', inplace=True)

# --- Connect to DB ---
conn = psycopg2.connect(
    host=DB_HOST,
    dbname=DB_NAME,
    user=DB_USER,
    password=DB_PASS,
    port=DB_PORT
)
cur = conn.cursor()

# --- Optional: Clear old data from data_2022 ---
cur.execute("DELETE FROM data_2022")
conn.commit()

# --- Define Insert Columns ---
columns = [
    'date', 'customer_name', 'contact_person', 'job_ref_no', 'serial_number',
    'model_no', 'item_location', 'logged_issue', 'assigned_engineer',
    'sales_rep', 'job_status', 'remarks', 'job_note_number', 'handover_date',
    'remark', 'company_id', 'customer_email', 'customer_location', 'client_remark',
    'remark_seen'
]

# --- Prepare Insert Values ---
values = [
    tuple(row[col] if col in row and pd.notna(row[col]) else None for col in columns)
    for _, row in df.iterrows()
]

# --- Execute Insert Query ---
insert_query = f"""
    INSERT INTO data_2022 ({', '.join(columns)})
    VALUES %s
"""

try:
    execute_values(cur, insert_query, values)
    conn.commit()
    print(f"✅ Successfully inserted {len(values)} rows into data_2022 with auto-mapped company_id.")
except Exception as e:
    conn.rollback()
    print("❌ Error occurred:", e)
finally:
    cur.close()
    conn.close()
