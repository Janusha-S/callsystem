import pandas as pd
import psycopg2
from psycopg2.extras import execute_values

# --- PostgreSQL DB Config ---
DB_HOST = "localhost"
DB_NAME = "call_log_system"
DB_USER = "postgres"
DB_PASS = "Janu20sha"
DB_PORT = 5432

# --- Excel File ---
excel_file = "2024data.xlsx"
df = pd.read_excel(excel_file)

# --- Clean & Normalize Columns ---
df.columns = [col.strip().lower().replace(" ", "_").replace(".", "") for col in df.columns]
print("Cleaned Columns:", df.columns.tolist())

# --- Rename Columns to Match DB ---
df.rename(columns={
    'item_serial_no': 'serial_number',
    'remarks1': 'remark'
}, inplace=True)

# --- Date Conversion ---
date_columns = [
    'date', 'handover_date', 'tr_send_date', 'quotation_send_date',
    'laptop_received_date_for_repair', 'complete_date'
]
for col in date_columns:
    if col in df.columns:
        df[col] = pd.to_datetime(df[col], errors='coerce', dayfirst=True).dt.date

# --- Company Mapping (based on `customer_name`) ---
company_mapping = {
    "mas": 1,
    "mas kreeda": 1,
    "mas direct": 1,
    "mas battaramulla": 1,
    "mas unichella": 1,
    "mas linea": 1,
    "mas contourline": 1,
    "mas nirmana": 1,
    "mas methiliya": 1,
    "mas twinery": 1,
    "mas sleekline": 1,
    "mas shadowline": 1,
    "mas asialine": 1,
    "mas legato": 1,
    "bodyline": 1,
    "thurulie": 1,
    "unichela": 1,
    "slimline": 1,
    "linea aqua": 1,
    "united motors": 4,
    "cargills": 25,
    "aitken spence": 7,
    "trischel": 34,
}

def get_company_id(customer_name):
    name = str(customer_name).lower()
    for keyword, comp_id in company_mapping.items():
        if keyword in name:
            return comp_id
    return None  # Unmatched

df['company_id'] = df['customer_name'].apply(get_company_id)

# --- Handle Missing Mappings ---
unmatched = df[df['company_id'].isnull()][['customer_name', 'job_ref_no']]
if not unmatched.empty:
    print("⚠️  Skipping rows with unknown company names:")
    print(unmatched)
    df = df[df['company_id'].notnull()]

# --- Drop Duplicates ---
df = df.drop_duplicates(subset=['job_ref_no'], keep='last')

# --- Replace NaNs with None ---
df = df.where(pd.notnull(df), None)

# --- Prepare UPSERT ---
columns = list(df.columns)
columns_quoted = [f'"{col}"' for col in columns]
values = [tuple(row) for row in df.to_numpy()]

insert_query = f"""
    INSERT INTO data_2024 ({', '.join(columns_quoted)})
    VALUES %s
    ON CONFLICT (job_ref_no)
    DO UPDATE SET
    {', '.join([f'"{col}"=EXCLUDED."{col}"' for col in columns if col != 'job_ref_no'])}
"""

# --- Execute UPSERT ---
conn = psycopg2.connect(
    host=DB_HOST,
    dbname=DB_NAME,
    user=DB_USER,
    password=DB_PASS,
    port=DB_PORT
)
cur = conn.cursor()

try:
    execute_values(cur, insert_query, values)
    conn.commit()
    print(f"✅ SUCCESS: {len(values)} rows upserted into data_2024.")
except Exception as e:
    print("❌ ERROR during UPSERT:", e)
    conn.rollback()

cur.close()
conn.close()
