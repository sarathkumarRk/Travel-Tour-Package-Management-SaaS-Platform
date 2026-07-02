# 🌍 Travel & Tour Package Management SaaS Platform

A Full-Stack SaaS application built using **FastAPI**, **React (Vite)**, **MySQL**, and **JWT Authentication**. The platform enables travel agencies to manage tour packages, bookings, payments, travelers, refunds, and tour guides through a centralized system.

---

# 🚀 Features

## 👤 Authentication

- User Registration
- User Login
- JWT Authentication
- Role-Based Authorization

### Roles

- Customer
- Tour Guide
- Travel Agency Admin

---

# 👤 Customer Features

- Browse Tour Packages
- Book Tour Packages
- Upload Traveler Documents
- Add Traveler Details
- Make Stripe Payments
- Download Booking PDF
- Download Itinerary PDF
- Download Payment Receipt PDF
- View Booking History
- Request Booking Cancellation

---

# 🧑‍✈️ Tour Guide Features

- View Assigned Trips
- View Travelers
- Update Trip Progress
- Update Trip Status
- Guide Dashboard

---

# 🏢 Admin Features

- Create Tour Packages
- Upload Package Images
- Manage Bookings
- Assign Tour Guides
- Process Refunds
- Dashboard Reports

---

# 💳 Stripe Integration

- Tour Package Payment
- Refund Processing

---

# ☁️ Cloudinary Integration

- Tour Package Images
- Traveler Document Uploads

---

# 📧 Email Notifications

- Booking Confirmation
- Payment Confirmation
- Trip Reminder
- Booking Cancellation
- Refund Completion

---

# 📄 PDF Generation

- Booking Confirmation PDF
- Travel Itinerary PDF
- Payment Receipt PDF

---

# 🛠️ Tech Stack

## Backend

- FastAPI
- SQLAlchemy
- MySQL
- JWT Authentication
- Alembic
- Stripe
- Cloudinary
- FastAPI Mail

## Frontend

- React (Vite)
- Tailwind CSS
- React Router
- Axios
- React Hook Form

---

# 📂 Project Structure

```
Travel Tour Package Management SaaS Platform
│
├── backend
│   ├── app
│   │   ├── models
│   │   ├── routes
│   │   ├── schemas
│   │   ├── services
│   │   ├── depens
│   │   ├── config.py
│   │   ├── database.py
│   │   └── main.py
│   │
│   ├── alembic
│   ├── requirements.txt
│   └── .env
│
└── frontend
    ├── src
    │   ├── pages
    │   ├── components
    │   ├── routes
    │   └── api
    │
    └── package.json
```

---

# ⚙️ Backend Setup

## Create Virtual Environment

```bash
python -m venv venv
```

Activate Virtual Environment

### Windows

```bash
venv\Scripts\activate
```

### Linux / Mac

```bash
source venv/bin/activate
```

Install Packages

```bash
pip install -r requirements.txt
```

Run Backend

```bash
uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger

```
http://127.0.0.1:8000/docs
```

---

# 💻 Frontend Setup

Install Packages

```bash
npm install
```

Run Frontend

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# 🔐 Environment Variables

Create a **.env** file.

```
DATABASE_URL=

SECRET_KEY=

ALGORITHM=

ACCESS_TOKEN_EXPIRE_MINUTES=

STRIPE_SECRET_KEY=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=

MAIL_USERNAME=

MAIL_PASSWORD=

MAIL_FROM=

MAIL_PORT=

MAIL_SERVER=
```

---

# 📚 API Endpoints

## Authentication

```
POST /auth/register

POST /auth/login
```

---

## Tour Packages

```
GET /packages

POST /packages
```

---

## Bookings

```
POST /bookings

GET /bookings

PUT /bookings/{id}/cancel-request
```

---

## Travelers

```
POST /travelers

GET /travelers/{booking_id}
```

---

## Uploads

```
PUT /uploads/{traveler_id}
```

---

## Payments

```
POST /payments/{booking_id}

PUT /payments/{booking_id}/complete
```

---

## Refunds

```
POST /refunds/{booking_id}
```

---

## Guide

```
GET /guides/trips

GET /guides/travelers/{booking_id}

PUT /guides/progress/{booking_id}

PUT /guides/status/{booking_id}
```

---

## Dashboard

```
GET /dashboard/stats

GET /customer-dashboard/stats

GET /guide-dashboard/stats
```

---

## PDF

```
GET /pdf/booking/{booking_id}

GET /pdf/itinerary/{booking_id}

GET /pdf/payment/{payment_id}
```

---

# 🗄️ Database Models

- User
- TourPackage
- Booking
- Traveler
- TourGuide
- GuideAssignment
- Payment
- Refund

---

# 🔄 Booking Workflow

```
Customer

↓

Browse Packages

↓

Book Tour

↓

Upload Traveler Details

↓

Stripe Payment

↓

Booking Confirmed

↓

Trip Starts

↓

Trip Completed
```

---

# 🔄 Refund Workflow

```
Customer Requests Cancellation

↓

Admin Reviews

↓

Stripe Refund

↓

Refund Completed
```

---

# 🏗️ Architecture

```
React Frontend

        │

Axios REST API

        │

FastAPI Backend

        │

Business Logic

        │

SQLAlchemy ORM

        │

MySQL Database

        │

Third Party Services

    ├── Stripe

    ├── Cloudinary

    ├── SMTP

    └── PDF Generator
```

---

# 👨‍💻 Developed Using

- FastAPI
- React
- MySQL
- SQLAlchemy
- JWT
- Stripe
- Cloudinary
- Tailwind CSS
- Axios
- React Hook Form

---