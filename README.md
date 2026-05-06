# Café Fausse Web Application

A full-stack restaurant web application built with React, Flask, and PostgreSQL for the Quantic MSAIE Web Application & Interface Design project.

## Tech Stack

- **Frontend:** React 18 + JSX, Vite, React Router, Axios
- **Backend:** Flask (Python), Flask-CORS
- **Database:** PostgreSQL 18
- **Styling:** CSS Flexbox and Grid

## Project Structure
cafe_fausse/
├── frontend/          # React application
│   ├── public/
│   │   └── images/    # Restaurant images
│   └── src/
│       ├── components/
│       │   └── Navbar.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Menu.jsx
│       │   ├── Reservations.jsx
│       │   ├── AboutUs.jsx
│       │   └── Gallery.jsx
│       ├── App.jsx
│       └── App.css
└── backend/           # Flask application
├── app.py
├── .env
└── venv/

## Prerequisites

- Node.js v18+
- Python 3.10+
- PostgreSQL 17+

## Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd cafe_fausse
```

### 2. Database setup

Connect to PostgreSQL and run:

```sql
CREATE DATABASE cafe_fausse;
CREATE USER cafe_user WITH PASSWORD 'cafe123';
GRANT ALL PRIVILEGES ON DATABASE cafe_fausse TO cafe_user;
GRANT ALL ON SCHEMA public TO cafe_user;
ALTER DATABASE cafe_fausse OWNER TO cafe_user;
```

### 3. Backend setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install flask flask-cors psycopg2-binary python-dotenv
```

Create a `.env` file in the `backend` folder:

DATABASE_URL=postgresql://cafe_user:cafe123@localhost:5432/cafe_fausse
FLASK_ENV=development
FLASK_DEBUG=1

Start the Flask server:

```bash
python app.py
```

The backend runs on http://127.0.0.1:5000

### 4. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on http://localhost:5173

## Features

- **Home Page** — Hero image, contact info, hours, awards, reviews, newsletter signup
- **Menu Page** — Full menu segmented by category with prices and descriptions
- **Reservations Page** — Table booking form with date/time selection, guest count, and real-time availability check across 30 tables
- **About Us Page** — Restaurant history, founder biographies, and commitment to quality
- **Gallery Page** — Photo gallery with lightbox viewer, awards, and customer reviews
- **Newsletter Signup** — Email subscription stored in the database
- **Reservation System** — Flask API assigns a random available table per time slot, rejects fully booked slots, stores customer and reservation data in PostgreSQL

## Database Schema

**customers**
| Column | Type |
|---|---|
| customer_id | SERIAL PRIMARY KEY |
| customer_name | VARCHAR(100) |
| customer_email | VARCHAR(100) |
| phone_number | VARCHAR(20) |
| newsletter_signup | BOOLEAN |

**reservations**
| Column | Type |
|---|---|
| reservation_id | SERIAL PRIMARY KEY |
| customer_id | INTEGER (FK) |
| time_slot | TIMESTAMP |
| table_number | INTEGER |

## Running Both Servers

You need two terminals running simultaneously:

**Terminal 1 — Backend:**
```bash
cd backend
venv\Scripts\activate
python app.py
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```
