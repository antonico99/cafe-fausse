from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2
import psycopg2.extras
import os
import random
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

def get_db():
    conn = psycopg2.connect(os.getenv("DATABASE_URL"))
    return conn

def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        CREATE TABLE IF NOT EXISTS customers (
            customer_id SERIAL PRIMARY KEY,
            customer_name VARCHAR(100) NOT NULL,
            customer_email VARCHAR(100) NOT NULL,
            phone_number VARCHAR(20),
            newsletter_signup BOOLEAN DEFAULT FALSE
        );
    """)
    cur.execute("""
        CREATE TABLE IF NOT EXISTS reservations (
            reservation_id SERIAL PRIMARY KEY,
            customer_id INTEGER REFERENCES customers(customer_id),
            time_slot TIMESTAMP NOT NULL,
            table_number INTEGER NOT NULL
        );
    """)
    conn.commit()
    cur.close()
    conn.close()

# --- Reservations ---
@app.route('/api/reservations', methods=['POST'])
def make_reservation():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    phone = data.get('phone', '')
    time_slot = data.get('time_slot')
    guests = data.get('guests')
    newsletter = data.get('newsletter', False)

    if not all([name, email, time_slot, guests]):
        return jsonify({'error': 'Missing required fields'}), 400

    conn = get_db()
    cur = conn.cursor()

    # Check availability (30 tables total)
    cur.execute("""
        SELECT table_number FROM reservations WHERE time_slot = %s
    """, (time_slot,))
    booked_tables = [row[0] for row in cur.fetchall()]

    if len(booked_tables) >= 30:
        cur.close()
        conn.close()
        return jsonify({'error': 'No tables available for this time slot. Please choose another time.'}), 409

    available = [t for t in range(1, 31) if t not in booked_tables]
    assigned_table = random.choice(available)

    # Insert customer
    cur.execute("""
        INSERT INTO customers (customer_name, customer_email, phone_number, newsletter_signup)
        VALUES (%s, %s, %s, %s) RETURNING customer_id
    """, (name, email, phone, newsletter))
    customer_id = cur.fetchone()[0]

    # Insert reservation
    cur.execute("""
        INSERT INTO reservations (customer_id, time_slot, table_number)
        VALUES (%s, %s, %s) RETURNING reservation_id
    """, (customer_id, time_slot, assigned_table))
    reservation_id = cur.fetchone()[0]

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({
        'message': 'Reservation confirmed!',
        'reservation_id': reservation_id,
        'table_number': assigned_table
    }), 201

# --- Newsletter ---
@app.route('/api/newsletter', methods=['POST'])
def newsletter_signup():
    data = request.json
    email = data.get('email')
    name = data.get('name', '')

    if not email:
        return jsonify({'error': 'Email is required'}), 400

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        INSERT INTO customers (customer_name, customer_email, newsletter_signup)
        VALUES (%s, %s, TRUE)
    """, (name, email))
    conn.commit()
    cur.close()
    conn.close()

    return jsonify({'message': 'Successfully subscribed to newsletter!'}), 201

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)