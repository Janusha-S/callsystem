from flask import request, jsonify
from datetime import datetime
import psycopg2
import psycopg2.extras

def get_db_connection():
    return psycopg2.connect(
        host="localhost",
        database="call_log_system",
        user="postgres",
        password="Janu20sha"
    )

def register_routes(app):
    # ------------------------ STAFF ROUTES ------------------------
    @app.route('/admin/add_staff', methods=['POST'])
    def add_staff():
        data = request.get_json()
        username = data.get('username')
        password = data.get('password')
        email = data.get('email')
        role = data.get('role', 'staff')
        approved = data.get('approved', False)
        performed_by = data.get('performed_by', 'admin')

        conn = get_db_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("""
                INSERT INTO staff_users (username, password, email, role, approved)
                VALUES (%s, %s, %s, %s, %s)
            """, (username, password, email, role, approved))

            cursor.execute("""
                INSERT INTO audit_logs (action, timestamp, performed_by, details)
                VALUES (%s, %s, %s, %s)
            """, ("Added staff", datetime.utcnow(), performed_by, f"Added staff: {username}"))

            conn.commit()
            return jsonify({'message': 'Staff added successfully'}), 200
        except psycopg2.errors.UniqueViolation:
            conn.rollback()
            return jsonify({'error': 'Username already exists'}), 400
        except Exception as e:
            conn.rollback()
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    @app.route('/admin/get_staff_usernames', methods=['GET'])
    def get_staff_usernames():
        conn = get_db_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("SELECT username FROM staff_users ORDER BY username")
            usernames = cursor.fetchall()
            return jsonify([u[0] for u in usernames]), 200
        except Exception as e:
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    @app.route('/admin/get_staff/<string:username>', methods=['GET'])
    def get_staff(username):
        conn = get_db_connection()
        cursor = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
        try:
            cursor.execute("""
                SELECT username, password, email, role, approved 
                FROM staff_users 
                WHERE username = %s
            """, (username,))
            staff = cursor.fetchone()
            return jsonify(dict(staff)) if staff else (jsonify({'error': 'Staff user not found'}), 404)
        except Exception as e:
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    @app.route('/admin/edit_staff/<string:username>', methods=['PUT'])
    def edit_staff(username):
        data = request.get_json()
        new_username = data.get('username', username)
        password = data.get('password')
        email = data.get('email')
        role = data.get('role')
        approved = data.get('approved')
        performed_by = data.get('performed_by', 'admin')

        conn = get_db_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("""
                UPDATE staff_users
                SET username = %s, password = %s, email = %s, role = %s, approved = %s
                WHERE username = %s
            """, (new_username, password, email, role, approved, username))

            cursor.execute("""
                INSERT INTO audit_logs (action, timestamp, performed_by, details)
                VALUES (%s, %s, %s, %s)
            """, ("Edited staff", datetime.utcnow(), performed_by,
                   f"Edited staff from username {username} to {new_username}, email={email}, role={role}, approved={approved}"))

            conn.commit()
            return jsonify({'message': 'Staff updated successfully'}), 200
        except Exception as e:
            conn.rollback()
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    @app.route('/admin/delete_staff/<string:username>', methods=['DELETE'])
    def delete_staff(username):
        data = request.get_json() or {}
        performed_by = data.get('performed_by', 'admin')

        conn = get_db_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("DELETE FROM staff_users WHERE username = %s", (username,))

            cursor.execute("""
                INSERT INTO audit_logs (action, timestamp, performed_by, details)
                VALUES (%s, %s, %s, %s)
            """, ("Deleted staff", datetime.utcnow(), performed_by, f"Deleted staff username {username}"))

            conn.commit()
            return jsonify({'message': 'Staff deleted successfully'}), 200
        except Exception as e:
            conn.rollback()
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    # ------------------------ CLIENT ROUTES ------------------------
    @app.route('/admin/add_client', methods=['POST'])
    def add_client():
        data = request.get_json()
        username = data.get('username')
        password = data.get('password')
        company_id = data.get('company_id')
        performed_by = data.get('performed_by', 'admin')

        conn = get_db_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("""
                INSERT INTO clients (username, password, company_id, approved)
                VALUES (%s, %s, %s, %s)
            """, (username, password, company_id, True))

            cursor.execute("""
                INSERT INTO audit_logs (action, timestamp, performed_by, details)
                VALUES (%s, %s, %s, %s)
            """, ("Added client", datetime.utcnow(), performed_by, f"Added client: {username}"))

            conn.commit()
            return jsonify({'message': 'Client added successfully'}), 200
        except Exception as e:
            conn.rollback()
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    @app.route('/admin/get_client_usernames', methods=['GET'])
    def get_client_usernames():
        conn = get_db_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("SELECT username FROM clients ORDER BY username")
            usernames = cursor.fetchall()
            return jsonify([u[0] for u in usernames]), 200
        except Exception as e:
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    @app.route('/admin/get_client/<string:username>', methods=['GET'])
    def get_client(username):
        conn = get_db_connection()
        cursor = conn.cursor(cursor_factory=psycopg2.extras.DictCursor)
        try:
            cursor.execute("""
                SELECT username, password, company_id 
                FROM clients 
                WHERE username = %s
            """, (username,))
            client = cursor.fetchone()
            return jsonify(dict(client)) if client else (jsonify({'error': 'Client not found'}), 404)
        except Exception as e:
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    @app.route('/admin/edit_client/<string:username>', methods=['PUT'])
    def edit_client(username):
        data = request.get_json()
        new_username = data.get('username', username)
        password = data.get('password')
        company_id = data.get('company_id')
        performed_by = data.get('performed_by', 'admin')

        conn = get_db_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("""
                UPDATE clients
                SET username = %s, password = %s, company_id = %s
                WHERE username = %s
            """, (new_username, password, company_id, username))

            cursor.execute("""
                INSERT INTO audit_logs (action, timestamp, performed_by, details)
                VALUES (%s, %s, %s, %s)
            """, ("Edited client", datetime.utcnow(), performed_by,
                   f"Edited client from username {username} to {new_username}, company_id={company_id}"))

            conn.commit()
            return jsonify({'message': 'Client updated successfully'}), 200
        except Exception as e:
            conn.rollback()
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    @app.route('/admin/delete_client/<string:username>', methods=['DELETE'])
    def delete_client(username):
        data = request.get_json() or {}
        performed_by = data.get('performed_by', 'admin')

        conn = get_db_connection()
        cursor = conn.cursor()
        try:
            cursor.execute("DELETE FROM clients WHERE username = %s", (username,))

            cursor.execute("""
                INSERT INTO audit_logs (action, timestamp, performed_by, details)
                VALUES (%s, %s, %s, %s)
            """, ("Deleted client", datetime.utcnow(), performed_by, f"Deleted client username {username}"))

            conn.commit()
            return jsonify({'message': 'Client deleted successfully'}), 200
        except Exception as e:
            conn.rollback()
            return jsonify({'error': str(e)}), 500
        finally:
            cursor.close()
            conn.close()

    # ------------------------ ADMIN PROFILE ROUTES ------------------------
    @app.route('/api/admin/update_profile', methods=['GET','OPTIONS'])
    def get_admin_profile():
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute('SELECT * FROM email_credentials WHERE id = 1')  # Assuming only one admin
        admin = cur.fetchone()
        cur.close()
        conn.close()

        if admin:
            return jsonify({
                'id': admin[0],
                'email': admin[1],
                'password': admin[2]
            })
        return jsonify({'error': 'Admin not found'}), 404

    @app.route('/api/admin/update_profile', methods=['PUT','OPTIONS'])
    def update_admin_profile():
        data = request.json
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return jsonify({'error': 'Email and password are required'}), 400

        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("""
            UPDATE email_credentials SET email = %s, password = %s WHERE id = 1
        """, (email, password))
        conn.commit()
        cur.close()
        conn.close()

        return jsonify({'message': 'Profile updated successfully'})
