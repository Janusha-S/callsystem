from flask import Flask, jsonify, request
from flask_cors import CORS
import psycopg2
import psycopg2.extras
import re
from datetime import datetime
from datetime import timedelta

def sanitize_date(value):
    if not value or str(value).strip() == "":
        return None
    try:
        return datetime.strptime(value, "%a, %d %b %Y %H:%M:%S %Z").date()
    except ValueError:
        pass
    try:
        return datetime.strptime(value, "%Y-%m-%d").date()
    except ValueError:
        pass
    try:
        return datetime.strptime(value, "%d/%m/%Y").date()  # ← Add this
    except ValueError:
        print(f"⚠️ Unable to parse date: {value}")
        return None



def validate_table_name(name):
    if not re.match(r'^data_20\d{2}$', name):
        raise ValueError("Invalid table name")


data_store = {
    "data_2020": [],
    "data_2021": [],
    "data_2022": [],
    "data_2023": [],
    "data_2024": [],
    "data_2025": [],
  
}

# Initialize Flask app
app = Flask(__name__)
app.permanent_session_lifetime = timedelta(minutes=30)  # ⏱ Auto logout after 30 minutes
app.config['SESSION_COOKIE_SAMESITE'] = 'None'  # allow cross-site (localhost:3000 ↔ 5000/5001)
app.config['SESSION_COOKIE_SECURE'] = False     # ❗ for local dev only. Set to True in production with HTTPS


# ✅ Apply CORS to all routes
CORS(app, origins="http://localhost:3000", supports_credentials=True)

# ✅ Also handle preflight (OPTIONS) responses
@app.after_request
def after_request(response):
    response.headers.add("Access-Control-Allow-Origin", "http://localhost:3000")
    response.headers.add("Access-Control-Allow-Headers", "Content-Type,Authorization")
    response.headers.add("Access-Control-Allow-Methods", "GET,PUT,POST,DELETE,OPTIONS")
    response.headers.add("Access-Control-Allow-Credentials", "true")  # ✅ Add this line
    return response


# Database configuration
DB_HOST = "localhost"
DB_NAME = "call_log_system"
DB_USER = "postgres"
DB_PASS = "Janu20sha"

def get_db_connection():
    try:
        conn = psycopg2.connect(
            host=DB_HOST,
            database=DB_NAME,
            user=DB_USER,
            password=DB_PASS
        )
        return conn
    except psycopg2.OperationalError as e:
        print(f"❌ Database connection failed: {e}")
        raise e


# ------------------ API ROUTES ------------------ #

# 1. Fetch all year data
def clean_data(data):
    for key, value in data.items():
        # Convert empty strings to None for date fields or numeric fields as needed
        if value == "":
            data[key] = None
    return data
@app.route('/api/data/<year>', methods=['GET', 'POST'])
def fetch_or_add_year_data(year):
    table_name = f"data_{year}"
    if request.method == 'GET':
        try:
            conn = get_db_connection()
            cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
            cur.execute(f"SELECT * FROM {table_name};")
            data = cur.fetchall()
            cur.close()
            conn.close()
            return jsonify([dict(row) for row in data])
        except Exception as e:
            return jsonify({'error': str(e)}), 500

    elif request.method == 'POST':
        data = request.get_json()
        data = clean_data(data)  # Your clean_data function to convert empty strings to None

        
        try:
            print("Received POST data:", data)
            conn = get_db_connection()
            cur = conn.cursor()
            columns = ', '.join(data.keys())
            placeholders = ', '.join(['%s'] * len(data))
            values = list(data.values())
            query = f"INSERT INTO {table_name} ({columns}) VALUES ({placeholders}) RETURNING *;"
            print("Executing query:", values)
            print("With values:", values)
            cur.execute(query, values)
            conn.commit()
            cur.close()
            conn.close()
            return jsonify({'message': 'Record added successfully'}), 201
        except Exception as e:
            print("ERROR during POST insert:", e)
            return jsonify({'error': str(e)}), 500

    # If neither GET nor POST (should never happen due to route methods)
    return jsonify({'error': 'Method not allowed'}), 405


# 2. Fetch company-specific data across years
@app.route('/api/client-data/<int:company_id>', methods=['GET'])
def fetch_client_data_by_company(company_id):
    result = {}
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)

        cur.execute("""
            SELECT table_name
            FROM information_schema.tables
            WHERE table_schema = 'public'
              AND table_name ~ '^data_20[0-9]+$';
        """)
        table_names = [row[0] for row in cur.fetchall()]
        print("📦 Available tables for company:", table_names)

        for table in table_names:
            try:
                print(f"🔍 Checking table: {table}")
                cur.execute(f"SELECT * FROM {table} WHERE company_id = %s;", (company_id,))
                rows = cur.fetchall()
                print(f"✅ {table} returned {len(rows)} rows")
                result[table] = [dict(row) for row in rows]
            except Exception as e:
                print(f"⚠️ Error reading {table}:", e)
                continue

        cur.close()
        conn.close()
        return jsonify(result)
    except Exception as e:
        print("❌ Error:", e)
        return jsonify({'error': str(e)}), 500

# 4. Update any fields by ID
@app.route('/api/update/<table>/<int:record_id>', methods=['PUT'])
def update_record(table, record_id):
    if not request.is_json:
        return jsonify({"error": "Content-Type must be application/json"}), 415

    data = request.get_json()
    if not data:
        return jsonify({"error": "Empty update payload"}), 400

    conn = None
    try:
        print(f"🔄 Attempting to update record {record_id} in table '{table}' with data: {data}")
        conn = get_db_connection()
        cur = conn.cursor()

        # Check if table exists
        cur.execute("""
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_schema = 'public' 
                AND table_name = %s
            );
        """, (table,))
        exists = cur.fetchone()[0]
        if not exists:
            print(f"❌ Table '{table}' does not exist.")
            return jsonify({'error': f"Table '{table}' does not exist"}), 404

        # Check if record exists
        cur.execute(f"SELECT 1 FROM {table} WHERE id = %s;", (record_id,))
        if not cur.fetchone():
            print(f"⚠️ Record ID {record_id} not found in {table}")
            return jsonify({'error': 'Record not found'}), 404
        
         # Clean date fields
        date_fields = [
            'complete_date',
            'handover_date',
            'laptop_received_date_for_repair',
            'po_received_date',
            'quotation_send_date',
            'tr_send_date',
            'date'
        ]

        for field in date_fields:
            if field in data:
                data[field] = sanitize_date(data[field])
        # Prepare update query
        fields = ', '.join([f"{key} = %s" for key in data.keys()])
        values = list(data.values()) + [record_id]
        query = f"UPDATE {table} SET {fields} WHERE id = %s;"
        cur.execute(query, values)
        conn.commit()

        print(f"✅ Successfully updated record {record_id} in {table}")
        return jsonify({'message': 'Record updated successfully'}), 200

    except Exception as e:
        print(f"❌ Exception during update: {e}")
        if conn:
            conn.rollback()
        return jsonify({'error': str(e)}), 500

    finally:
        if conn:
            conn.close()

@app.route('/api/columns/<year>', methods=['GET'])
def get_table_columns(year):
    table_name = f"data_{year}"
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(f"""
           SELECT column_name 
FROM information_schema.columns 
WHERE table_name = %s;

        """, (table_name,))
        columns = [row[0] for row in cur.fetchall()]
        cur.close()
        conn.close()
        return jsonify(columns)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/create-table', methods=['POST'])
def create_table():
    data = request.get_json()
    name = data.get('name')
    columns = data.get('columns')

    if not name or not columns:
        return jsonify({'error': 'Table name and columns required'}), 400

    column_defs = ', '.join([f"{col['name']} {col['type']}" for col in columns])
    sql = f"CREATE TABLE {name} (id SERIAL PRIMARY KEY, {column_defs});"

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(sql)
        conn.commit()
        cur.close()
        conn.close()
        return jsonify({'message': f'Table {name} created'}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/available-years', methods=['GET'])
def get_available_years():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name LIKE 'data_20__';
        """)
        tables = [row[0] for row in cur.fetchall()]
        cur.close()
        conn.close()

        years = [t.split('_')[1] for t in tables if t.startswith('data_')]
        return jsonify(sorted(years))
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# 5. Delete by ID
@app.route('/api/delete/<table>/<int:record_id>', methods=['DELETE'])
def delete_record(table, record_id):
    conn = None
    try:
        print(f"🔍 Attempting to delete from {table}, record ID: {record_id}")
        conn = get_db_connection()
        cur = conn.cursor()
        
        # Check if table exists
        cur.execute("""
            SELECT EXISTS (
                SELECT FROM information_schema.tables 
                WHERE table_schema = 'public' 
                AND table_name = %s
            );
        """, (table,))
        exists = cur.fetchone()[0]
        if not exists:
            print(f"❌ Table '{table}' does not exist.")
            return jsonify({'error': f'Table {table} does not exist'}), 404

        cur.execute(f"DELETE FROM {table} WHERE id = %s RETURNING id", (record_id,))
        deleted = cur.fetchone()
        conn.commit()

        if deleted:
            print(f"✅ Record {record_id} deleted from {table}")
            return jsonify({'message': f'Record {record_id} deleted from {table}'}), 200
        else:
            print(f"⚠️ Record ID {record_id} not found in {table}")
            return jsonify({'error': 'Record ID not found'}), 404

    except Exception as e:
        print(f"❌ Exception occurred during delete: {e}")
        if conn:
            conn.rollback()
        return jsonify({'error': str(e)}), 500
    finally:
        if conn:
            conn.close()

def get_table_columns(table_name):
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("""
            SELECT column_name FROM information_schema.columns 
            WHERE table_name = %s
        """, (table_name,))
        columns = [row[0] for row in cur.fetchall()]
        cur.close()
        conn.close()
        return columns
    except Exception as e:
        print(f"❌ Error fetching columns for {table_name}:", e)
        return []

# 6. Add new record
@app.route('/api/add/<table_name>', methods=['POST'])
def add_record(table_name):
    try:
        validate_table_name(table_name)

        data = request.get_json()
        print("🔹 Raw received data:", data)

        # 🧹 Optional: clean data as before
        data = clean_data(data)
        print("🔹 Cleaned data:", data)

        # ✅ Only allow columns that exist in DB
        allowed_columns = get_table_columns(table_name)
        data = {k: v for k, v in data.items() if k in allowed_columns}

        if not data:
            return jsonify({'error': 'No valid fields to insert'}), 400

        columns = ', '.join(data.keys())
        placeholders = ', '.join(['%s'] * len(data))
        values = list(data.values())

        query = f"INSERT INTO {table_name} ({columns}) VALUES ({placeholders});"
        print("🔹 SQL Query:", query)
        print("🔹 Values:", values)

        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(query, values)
        conn.commit()
        cur.close()
        conn.close()

        return jsonify({'message': 'Record added successfully'}), 201

    except ValueError as ve:
        print("❌ ValueError:", ve)
        return jsonify({'error': str(ve)}), 400
    except Exception as e:
        print("🔥 Uncaught Exception:", e)
        return jsonify({'error': str(e)}), 500

@app.route('/api/alter-table', methods=['POST'])
def alter_table():
    data = request.get_json()
    table = data.get('table')
    column = data.get('column')
    col_type = data.get('type')

    if not table or not column or not col_type:
        return jsonify({'error': 'Table, column, and type are required'}), 400

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(f'ALTER TABLE {table} ADD COLUMN {column} {col_type};')
        conn.commit()
        cur.close()
        conn.close()
        return jsonify({'message': f'Column {column} added to {table}'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/delete-column', methods=['POST'])
def delete_column():
    data = request.get_json()
    table = data.get('table')
    column = data.get('column')

    if not table or not column:
        return jsonify({'error': 'Table and column are required'}), 400

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(f'ALTER TABLE {table} DROP COLUMN {column};')
        conn.commit()
        cur.close()
        conn.close()
        return jsonify({'message': f'Column {column} deleted from {table}'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    
    # ✅ STAFF: Add new row
@app.route('/staff/add_row/<table_name>', methods=['POST'])
def staff_add_row(table_name):
    data = request.json
    keys = data.keys()
    values = [data[key] for key in keys]

    try:
        conn = get_connection()
        cur = conn.cursor()
        insert_query = sql.SQL("INSERT INTO {} ({}) VALUES ({})").format(
            sql.Identifier(table_name),
            sql.SQL(', ').join(map(sql.Identifier, keys)),
            sql.SQL(', ').join(sql.Placeholder() * len(values))
        )
        cur.execute(insert_query, values)
        conn.commit()
        cur.close()
        conn.close()
        return jsonify({'message': 'Row added successfully'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500
@app.route('/api/companies', methods=['GET'])
def get_companies():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT id, name FROM companies ORDER BY name;")
        companies = cur.fetchall()
        cur.close()
        conn.close()

        result = [{'id': row[0], 'name': row[1]} for row in companies]
        return jsonify(result), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/staff/edit_row/<table_name>/<int:row_id>', methods=['PUT'])
def edit_row(table_name, row_id):
    try:
        data = request.get_json()
        print(f"Received data to update: {data}")
        print(f"Target table: {table_name}, row ID: {row_id}")

        if not data:
            return jsonify({'error': 'No data provided'}), 400

        # Validate table name to avoid SQL injection
        if not table_name.startswith('data_') or not table_name.split('_')[-1].isdigit():
            return jsonify({'error': 'Invalid table name'}), 400

        # Build dynamic SET clause
        set_clause = ', '.join([f"{key} = %s" for key in data.keys()])
        values = list(data.values())
        values.append(row_id)  # Append ID for the WHERE clause

        query = f"UPDATE {table_name} SET {set_clause} WHERE id = %s"

        # Connect and execute
        conn = psycopg2.connect(
            host="localhost",
            dbname="call_log_system",
            user="postgres",
            password="Janu20sha",
            port="5432"
        )
        cur = conn.cursor()
        cur.execute(query, values)
        conn.commit()
        cur.close()
        conn.close()

        return jsonify({'message': 'Row updated successfully'}), 200

    except Exception as e:
        print(f"❌ Error occurred: {e}")  # <--- This will help identify the issue
        return jsonify({'error': str(e)}), 500
    
    

# ------------------ MAIN ------------------ #
if __name__ == '__main__':
    app.run(port=5001, debug=True)

