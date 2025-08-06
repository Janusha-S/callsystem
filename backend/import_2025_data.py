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
excel_file = "2025data.xlsx"
df = pd.read_excel(excel_file)

# --- Clean & Normalize Column Names ---
df.columns = [col.strip().lower().replace(" ", "_").replace(".", "") for col in df.columns]
print("Cleaned Columns:", df.columns.tolist())

# --- Optional Rename ---
df.rename(columns={
    'item_serial_no': 'serial_number',
    'remarks1': 'remark',
}, inplace=True)

# --- Date Conversion ---
date_columns = [
    'date', 'handover_date', 'tr_send_date', 'quotation_send_date',
    'laptop_received_date_for_repair', 'complete_date', 'po_received_date'
]
for col in date_columns:
    if col in df.columns:
        df[col] = pd.to_datetime(df[col], errors='coerce', dayfirst=True).dt.date

# --- Company Mapping Based on Customer Name Substrings ---
company_mapping = {
    "mas": 1,
    "mas kreeda": 1,
    "mas direct": 1,
    "mas nawala": 1,
    "mas battaramulla": 1,
    "mas unichella": 1,
    "mas linea": 1,
    "mas contourline": 1,
    "mas nirmana": 1,
    "mas methiliya": 1,
    "mas methliya": 1,
    "mas twinery": 1,
    "mas sleekline": 1,
    "mas shadowline": 1,
    "mas asialine": 1,
    "mas legato": 1,
    "mas innovation": 1,
    "mas active": 1,
    "bodyline": 1,
    "thurulie": 1,
    "slimline": 1,
    "unichela": 1,
    "linea aqua": 1,
    "sleek line": 1,
    "united motors": 4,
    "brown": 10,
    "cargills": 25,
    "aitken spence": 7,
    "hayleys": 19,
    "lolc": 10,
    "icbt": 2,
    "pership": 3,
    "cdb": 9,
    "cic": 5,
    "aia": 6,
    "amaliya foundation": 8,
    "prima": 11,
    "amante lanka": 12,
    "double yumm": 13,
    "british school": 14,
    "sterling after care": 15,
    "cinnamon experience": 16,
    "dimo": 17,
    "norfolk food": 18,
    "allianze": 20,
    "varna limited": 21,
    "siam city": 22,
    "slt": 23,
    "aramex": 24,
    "lion brewery": 26,
    "weerodara": 28,
    "w.m.mendis": 27,
    "seeingo lanka": 29,
    "trischel": 34,
}

def get_company_id(name):
    if not isinstance(name, str):
        return None
    name = name.lower()
    for keyword, comp_id in company_mapping.items():
        if keyword in name:
            return comp_id
    return None

# --- Assign Company IDs ---
df['company_id'] = df['customer_name'].apply(get_company_id)

# --- Show and Skip Unmatched ---
# --- Show Unmatched, but DO NOT Drop Them ---
unmatched = df[df['company_id'].isnull()][['customer_name', 'job_ref_no']]
if not unmatched.empty:
    print("⚠️  These rows will be inserted WITHOUT a company_id:")
    print(unmatched)


# --- Drop Duplicate job_ref_no (keep last) ---
df = df.drop_duplicates(subset=['job_ref_no'], keep='last')
df = df.sort_values(by='date', ascending=True)

# --- Clean NaT / NaN / 'NaT' strings ---
for col in df.columns:
    df[col] = df[col].apply(lambda x: None if pd.isnull(x) or str(x).strip().lower() in ['nat', 'nan'] else x)

# --- Prepare UPSERT Query ---
columns = list(df.columns)
columns_quoted = [f'"{col}"' for col in columns]
values = [
    tuple(
        None if (pd.isna(x) or (isinstance(x, float) and x != x)) else x
        for x in row
    )
    for row in df.itertuples(index=False, name=None)
]



insert_query = f"""
    INSERT INTO data_2025 ({', '.join(columns_quoted)})
    VALUES %s
    ON CONFLICT (job_ref_no)
    DO UPDATE SET
    {', '.join([f'"{col}" = EXCLUDED."{col}"' for col in columns if col != 'job_ref_no'])}
"""

try:
    conn = psycopg2.connect(
        host=DB_HOST,
        dbname=DB_NAME,
        user=DB_USER,
        password=DB_PASS,
        port=DB_PORT
    )
    cur = conn.cursor()

    # Loop through each row to find which one fails
    for i, row in enumerate(values):
        try:
            execute_values(cur, insert_query, [row])
            conn.commit()
        except Exception as row_error:
            print(f"\n❌ ERROR on row {i + 1}:")
            print("Row Data:", row)
            
            print("Reason:", row_error)
            
            conn.rollback()
            break

    else:
        print(f"✅ SUCCESS: {len(values)} rows upserted into data_2025.")

except Exception as e:
    print("❌ DATABASE CONNECTION ERROR:", e)
    conn.rollback()
finally:
    cur.close()
    conn.close()
