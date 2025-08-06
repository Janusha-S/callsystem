from flask import Flask, request, jsonify , session
from flask_cors import CORS
import psycopg2
import smtplib
from email.message import EmailMessage
import hashlib
import random
import time
from flask_socketio import SocketIO
from config import register_routes 
import psycopg2.extras
from datetime import timedelta
from datetime import datetime
import pytz


tz = pytz.timezone('Asia/Colombo')
now = datetime.now(tz)


 # Register all routes from config.py here
app = Flask(__name__)

app.secret_key = 'Janu20sha'
app.permanent_session_lifetime = timedelta(minutes=30)

app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'      # ✅ Needed for cross-origin
app.config['SESSION_COOKIE_SECURE'] = False         # ✅ OK for localhost

CORS(app, origins="http://localhost:3000", supports_credentials=True)

socketio = SocketIO(app, cors_allowed_origins="http://localhost:3000")
@app.before_request
def make_session_permanent():
    session.permanent = True


@socketio.on('connect')
def handle_connect():
    print("✅ Client connected via WebSocket")

@socketio.on('disconnect')
def handle_disconnect():
    print("❌ Client disconnected")

register_routes(app) 

# --- Database Config ---
DB_HOST = "localhost"
DB_NAME = "call_log_system"
DB_USER = "postgres"
DB_PASS = "Janu20sha"

def get_db_connection():



    return psycopg2.connect(host=DB_HOST, database=DB_NAME, user=DB_USER, password=DB_PASS)


def get_allowed_years():
    try:
        conn = get_db_connection()
        cur = conn.cursor()

        cur.execute("""
            SELECT tablename FROM pg_tables
            WHERE schemaname = 'public' AND tablename ~ '^data_20[0-9]{2}$'
        """)  # Matches tables like 'data_2020', 'data_2029'

        tables = cur.fetchall()
        cur.close()
        conn.close()

        # Extract year part from 'data_2020'
        return [t[0].split('_')[1] for t in tables]
    except Exception as e:
        print("Error fetching allowed years:", e)
        return []

# --- Email Sending Function ---
def send_email(to_email, subject, content):
    smtp_server = "smtp.gmail.com"
    smtp_port = 587
    smtp_username = "gvathani@gmail.com"
    smtp_password = "zeylcvsqmgvjvbjo"  # no spaces in the app password!

    # You can customize this name for professional look:
    from_name = "ITS Lanka Support"

    # Build full From header with name
    msg = EmailMessage()
    msg.set_content(content)
    msg['Subject'] = subject
    msg['From'] = f"{from_name} <{smtp_username}>"
    msg['To'] = to_email

    try:
        with smtplib.SMTP(smtp_server, smtp_port) as server:
            server.ehlo()
            server.starttls()
            server.ehlo()
            server.login(smtp_username, smtp_password)
            server.send_message(msg)
        
        print(f"✅ Email sent to {to_email}")
        return True

    except smtplib.SMTPAuthenticationError:
        print("❌ Authentication error: check SMTP username/password")
        return False
    except smtplib.SMTPConnectError:
        print("❌ Connection error: could not connect to SMTP server")
        return False
    except Exception as e:
        print(f"❌ Failed to send email to {to_email}: {e}")
        return False

# --- Helper functions ---
def send_admin_approval_request(staff_id, username, staff_email):
    approval_link = f"http://localhost:3003/api/admin/approve-staff-link/{staff_id}"
    content = f"""
A new staff has registered:
Username: {username}
Email: {staff_email}

Click the link below to approve:
{approval_link}
"""
    return send_email("janunainu20@gmail.com", "Approve Staff Registration", content)

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()


# === STAFF LOGIN  ===
# === STAFF LOGIN  ===
@app.route('/api/staff/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    conn = get_db_connection()
    cur = conn.cursor()

    cur.execute("SELECT * FROM staff_users WHERE username=%s AND password=%s AND approved=TRUE", (username, password))
    user = cur.fetchone()

    cur.close()
    conn.close()

    if user:
        session.permanent = True  # enable session timeout
        session['staff_username'] = username  # store in Flask session
        return jsonify({"message": "Login successful", "user": username}), 200
    else:
        return jsonify({"error": "Invalid credentials"}), 401

@app.route('/api/staff/session-check', methods=['GET'])
def staff_session_check():
    if 'staff_username' in session:
        return jsonify({'loggedIn': True, 'username': session['staff_username']}), 200
    else:
        return jsonify({'loggedIn': False}), 401

@app.route('/api/staff/logout', methods=['POST'])
def staff_logout():
    session.pop('staff_username', None)
    return jsonify({'message': 'Logged out'}), 200


# === ADMIN LOGIN WITH OTP ===
otp_store = {}
logged_in_admin_email = None

@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    global otp_store, logged_in_admin_email
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Email and password required"}), 400

    conn = None
    cur = None
    try:
        
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("""
           SELECT id FROM email_credentials
    WHERE LOWER(email) = LOWER(%s) AND password = %s;
        """, (email, password))
        admin = cur.fetchone()

        if not admin:
            return jsonify({"error": "Invalid admin credentials"}), 401

       

        if logged_in_admin_email and logged_in_admin_email.lower() != email.lower():
            return jsonify({"error": "Another admin is already logged in. Try again later."}), 403

        otp = f"{random.randint(100000, 999999)}"
        expiry = time.time() + 300

        otp_store[email.lower()] = (otp, expiry)
        send_email(email, "Your Admin Login OTP", f"Your OTP is: {otp}. It expires in 5 minutes.")

        return jsonify({"message": "OTP sent to admin email. Please verify."}), 200

    except Exception as e:
        print("❌ Admin login error:", e)
        return jsonify({"error": str(e)}), 500
    finally:
        if cur: cur.close()
        if conn: conn.close()

@app.route('/api/admin/verify-otp', methods=['POST'])
def admin_verify_otp():
    global otp_store, logged_in_admin_email
    data = request.get_json()
    email = data.get("email")
    otp_input = data.get("otp")

    if not email or not otp_input:
        return jsonify({"error": "Email and OTP required"}), 400

    email_lower = email.lower()
    if email_lower not in otp_store:
        return jsonify({"error": "No OTP requested for this email"}), 400

    otp, expiry = otp_store[email_lower]
    if time.time() > expiry:
        del otp_store[email_lower]
        return jsonify({"error": "OTP expired. Please login again."}), 400

    if otp_input != otp:
        return jsonify({"error": "Invalid OTP"}), 401

    # ✅ Enable session
    session.permanent = True
    session['admin_email'] = email_lower
    logged_in_admin_email = email_lower

    del otp_store[email_lower]

    return jsonify({"message": "Admin logged in successfully"}), 200

@app.route('/api/admin/session-check', methods=['GET'])
def admin_session_check():
    if 'admin_email' in session:
        return jsonify({'loggedIn': True, 'email': session['admin_email']}), 200
    else:
        return jsonify({'loggedIn': False}), 401


@app.route('/api/admin/logout', methods=['POST'])
def admin_logout():
    session.pop('admin_email', None)
    global logged_in_admin_email
    logged_in_admin_email = None
    return jsonify({'message': 'Admin logged out successfully'}), 200


    if not email:
        return jsonify({"error": "Email required"}), 400

    if logged_in_admin_email == email.lower():
        logged_in_admin_email = None
        return jsonify({"message": "Admin logged out successfully"}), 200
    else:
        return jsonify({"error": "Admin not logged in or wrong email"}), 400

# === ADMIN FORGOT PASSWORD ===
forgot_otp_store = {}

@app.route('/api/admin/forgot-password', methods=['POST'])
def admin_forgot_password():
    data = request.get_json()
    email = data.get("email")

    if not email:
        return jsonify({"error": "Email is required"}), 400

    conn = None
    cur = None
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("""
            SELECT id FROM email_credentials
            WHERE LOWER(email) = LOWER(%s);
        """, (email,))
        admin = cur.fetchone()

        if not admin:
            return jsonify({"error": "No approved admin account with this email"}), 404

        otp = f"{random.randint(100000, 999999)}"
        expiry = time.time() + 300
        forgot_otp_store[email.lower()] = (otp, expiry)

        send_email(email, "Admin Password Reset OTP", f"Your OTP to reset your password is: {otp}. It will expire in 5 minutes.")
        return jsonify({"message": "OTP sent to admin email."}), 200

    except Exception as e:
        print("❌ Forgot password error:", e)
        return jsonify({"error": str(e)}), 500
    finally:
        if cur: cur.close()
        if conn: conn.close()


from flask import request, jsonify
import time
import hmac

@app.route('/api/admin/reset-password', methods=['POST'])
def admin_reset_password():
    data = request.get_json()
    email = data.get("email")
    otp_input = data.get("otp")
    new_password = data.get("new_password")

    if not email or not otp_input or not new_password:
        return jsonify({"error": "Email, OTP, and new password are required"}), 400

    email_lower = email.lower()

    # Check if OTP was sent
    if email_lower not in forgot_otp_store:
        return jsonify({"error": "No OTP request found for this email"}), 400

    stored_otp, expiry = forgot_otp_store[email_lower]

    # Check expiry
    if time.time() > expiry:
        del forgot_otp_store[email_lower]
        return jsonify({"error": "OTP has expired. Please request again."}), 400

    # Validate OTP
    if otp_input != stored_otp:
        return jsonify({"error": "Invalid OTP"}), 401

    # Hash the new password
    hashed_new_pw = hash_password(new_password)

    # Update password in DB
    conn = None
    cur = None
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("""
           UPDATE email_credentials
    SET password = %s
    WHERE LOWER(email) = %s;
        """, (new_password, email_lower))
        if cur.rowcount == 0:
            return jsonify({"error": "No matching admin account found"}), 404

        conn.commit()
        del forgot_otp_store[email_lower]
        return jsonify({"message": "Password reset successfully"}), 200

    except Exception as e:
        print("❌ Password reset error:", e)
        return jsonify({"error": str(e)}), 500
    finally:
        if cur: cur.close()
        if conn: conn.close()




@app.route('/api/client/login', methods=['POST'])
def client_login():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Missing JSON in request"}), 400

    username = data.get('username')
    password = data.get('password')
    company_id = data.get('company_id')

    if not username or not password or not company_id:
        return jsonify({"error": "Username, password and company ID are required"}), 400

    # Convert company_id to integer to match DB type
    try:
        company_id = int(company_id)
    except (TypeError, ValueError):
        return jsonify({"error": "Invalid company ID format"}), 400

    print(f"Login attempt: username={username}, password={password}, company_id={company_id} (type: {type(company_id)})")

    conn = None
    cur = None
    try:
        conn = get_db_connection()
        cur = conn.cursor()

        cur.execute("""
            SELECT c.id, c.username, c.password, c.company_id, c.approved, comp.company_name
            FROM clients c
            JOIN companies comp ON c.company_id = comp.company_id
            WHERE c.username = %s AND c.password = %s AND c.company_id = %s
        """, (username, password, company_id))

        client = cur.fetchone()

        if not client:
            return jsonify({"error": "Invalid username or password"}), 401

        client_id, db_username, db_password, db_company_id, approved, company_name = client

        if not approved:
            return jsonify({"error": "Account not yet approved"}), 403

        # ✅ Set session like staff
        session.permanent = True
        session['client_username'] = db_username
        session['client_company_id'] = db_company_id

        return jsonify({
            "message": "Client login successful",
            "username": db_username,
            "company_id": db_company_id,
            "company_name": company_name
        }), 200

    except Exception as e:
        print("❌ Client login error:", e)
        return jsonify({"error": str(e)}), 500
    finally:
        if cur: cur.close()
        if conn: conn.close()

@app.route('/api/client/session-check', methods=['GET'])
def client_session_check():
    if 'client_username' in session:
        return jsonify({'loggedIn': True, 'username': session['client_username']}), 200
    else:
        return jsonify({'loggedIn': False}), 401
@app.route('/api/client/logout', methods=['POST'])
def client_logout():
    session.pop('client_username', None)
    session.pop('client_company_id', None)
    return jsonify({'message': 'Logged out'}), 200



@app.route('/api/client-data/<int:company_id>', methods=['GET'])
def fetch_client_data_by_company(company_id):
    years = [2020, 2021, 2022, 2023, 2024, 2025]
    result = {}
    try:
        conn = get_db_connection()
        cur = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
        for year in years:
            table = f"data_{year}"
            try:
                cur.execute(f"SELECT * FROM {table} WHERE company_id = %s;", (company_id,))
                rows = cur.fetchall()
                print(f"Fetched {len(rows)} rows from {table} for company_id={company_id}")
                result[table] = [dict(row) for row in rows]
            except psycopg2.errors.UndefinedTable:
                print(f"Table {table} does not exist, skipping.")
                continue
        cur.close()
        conn.close()
        return jsonify(result)
    except Exception as e:
        print(f"Error occurred: {e}")  # Add this line to print error details
        return jsonify({'error': str(e)}), 500

@app.route('/api/companies', methods=['GET'])
def get_companies():
    conn = get_db_connection()
    cur = conn.cursor()
    # Remove admin_id from SELECT
    cur.execute('SELECT company_id, company_name FROM companies ORDER BY company_id ASC;')
    rows = cur.fetchall()
    cur.close()
    conn.close()
    
    companies = []
    for row in rows:
        companies.append({
            'company_id': row[0],
            'company_name': row[1],
            # Remove admin_id here
        })
    return jsonify({'companies': companies})


@app.route('/api/companies', methods=['POST'])
def add_company():
    data = request.get_json()
    company_name = data.get('company_name')

    if not company_name:
        return jsonify({'error': 'company_name is required'}), 400

    conn = get_db_connection()
    cur = conn.cursor()
    try:
        # Remove admin_id from INSERT
        cur.execute(
            'INSERT INTO companies (company_name) VALUES (%s)',
            (company_name,)
        )
        conn.commit()
    except Exception as e:
        conn.rollback()
        cur.close()
        conn.close()
        return jsonify({'error': str(e)}), 500

    cur.close()
    conn.close()

    return jsonify({'message': 'Company added'}), 201

@app.route('/api/companies/<int:company_id>', methods=['DELETE'])
def delete_company(company_id):
    conn = get_db_connection()
    cur = conn.cursor()
    try:
        # Execute delete query
        cur.execute('DELETE FROM companies WHERE company_id = %s', (company_id,))
        if cur.rowcount == 0:  # No row deleted
            cur.close()
            conn.close()
            return jsonify({'error': 'Company not found'}), 404

        conn.commit()
    except Exception as e:
        conn.rollback()
        cur.close()
        conn.close()
        return jsonify({'error': str(e)}), 500

    cur.close()
    conn.close()

    return jsonify({'message': 'Company deleted successfully'}), 200

@app.route('/admin/activity_logs', methods=['GET'])
def get_activity_logs():
    conn = get_db_connection()
    cursor = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
    try:
        cursor.execute("""
            SELECT * FROM staff_activity_logs ORDER BY timestamp DESC LIMIT 100
        """)
        logs = cursor.fetchall()
        return jsonify([dict(log) for log in logs]), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        cursor.close()
        conn.close()

@app.route('/staff/track_activity', methods=['POST'])
def track_staff_activity():
    data = request.get_json()
    print("📩 Received tracking log:", data)

    staff_username = data.get('staff_username')
    action = data.get('action')
    table_modified = data.get('table_modified')
    record_id = data.get('record_id')
    details = data.get('details')

    if not all([staff_username, action, table_modified]):
        return jsonify({'error': 'Missing required fields'}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("""
            INSERT INTO staff_activity_logs (staff_username, action, table_modified, record_id, details, timestamp)
            VALUES (%s, %s, %s, %s, %s, NOW())
        """, (staff_username, action, table_modified, record_id, details))
        conn.commit()
        return jsonify({'message': 'Activity logged successfully'}), 201
    except Exception as e:
        conn.rollback()
        return jsonify({'error': str(e)}), 500
    finally:
        cursor.close()
        conn.close()

@app.route('/admin/delete_log/<int:log_id>', methods=['DELETE'])
def delete_log(log_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM staff_activity_logs WHERE id = %s", (log_id,))
        conn.commit()
        return jsonify({'message': 'Log deleted successfully'}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        cursor.close()
        conn.close()
        
@app.route('/api/client-remark/<int:record_id>', methods=['PUT'])
def update_client_remark(record_id):
    data = request.get_json()
    client_remark = data.get('client_remark')
    year = data.get('year')

    allowed_years = get_allowed_years()
    if not year or year not in allowed_years:
        return jsonify({'error': f'Invalid or missing year: {year}'}), 400

    table_name = f"data_{year}"

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(
            f"UPDATE {table_name} SET client_remark = %s, remark_seen = FALSE WHERE id = %s",
            (client_remark, record_id)
        )
        print(f"Rows updated: {cur.rowcount}")  # Debug output

        if cur.rowcount == 0:
            # No row found with that id
            return jsonify({'error': f'Record with id {record_id} not found in {table_name}'}), 404

        conn.commit()
        cur.close()
        conn.close()

        socketio.emit('new_client_remark', {
            'recordId': record_id,
            'remark': client_remark,
            'year': year
        })

        return jsonify({'message': 'Remark updated and notification sent!'})
    except Exception as e:
        print("Error updating remark:", e)
        return jsonify({'error': 'Database error'}), 500


@app.route('/api/unseen-remarks', methods=['GET'])
def get_unseen_remarks():
    try:
        conn = get_db_connection()
        cur = conn.cursor()

        allowed_years = get_allowed_years()
        unseen_remarks = []

        for year in allowed_years:
            table_name = f"data_{year}"
            try:
                cur.execute(f"""
                    SELECT id, client_remark FROM {table_name}
                    WHERE remark_seen = FALSE
                    AND client_remark IS NOT NULL
                    AND TRIM(client_remark) <> ''
                """)
                rows = cur.fetchall()
                for row in rows:
                    unseen_remarks.append({
                        'id': row[0],
                        'client_remark': row[1],
                        'year': year
                    })
            except Exception as table_error:
                print(f"Error reading from {table_name}:", table_error)

        cur.close()
        conn.close()
        return jsonify(unseen_remarks)

    except Exception as e:
        print("Error fetching unseen remarks:", e)
        return jsonify({'error': 'Failed to fetch unseen remarks'}), 500


@app.route('/api/mark-remark-seen', methods=['PUT'])
def mark_remark_seen():
    data = request.get_json()
    print("Incoming data:", data)

    record_id = data.get('id') or data.get('record_id')
    table = data.get('table') or f"data_{data.get('year')}"  # Get table explicitly if provided
    year = data.get('year')

    if not record_id or not table or not year:
        return jsonify({'error': 'Missing record ID, year, or table'}), 400

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(f"UPDATE {table} SET remark_seen = TRUE WHERE id = %s", (record_id,))
        conn.commit()
        cur.close()
        conn.close()
        return jsonify({'message': 'Remark marked as seen'})
    except Exception as e:
        print('Error marking remark as seen:', e)
        return jsonify({'error': 'Database error'}), 500


   
# === MAIN === 
if __name__ == "__main__":
    socketio.run(app, host='0.0.0.0', port=5000, debug=True) # 