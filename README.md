# CRM360 – SaaS Customer Relationship Management Platform

A complete MCA major-project starter built from the CRM360 project specification.

## Technology
- Frontend: React + Vite
- Backend: Node.js + Express.js
- Database: MongoDB + Mongoose
- Authentication: JWT + bcrypt
- Charts: Recharts
- Icons: Lucide React

## Main modules
- User registration and login
- JWT authentication
- Role-based access: Admin, Sales Manager, Sales Executive
- Customer CRUD
- Lead CRUD and assignment
- Sales pipeline
- Task management
- Dashboard statistics and sales overview
- Notifications
- User profile
- Search and filtering
- Responsive UI

## Requirements
- Node.js 18+ recommended
- MongoDB local installation OR MongoDB Atlas

## Setup

### 1. Backend
Open a terminal in `backend`:

```bash
npm install
```

Copy `.env.example` to `.env` and edit it if required.

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

### 2. Frontend
Open another terminal in `frontend`:

```bash
npm install
npm run dev
```

Frontend runs on the URL shown by Vite, normally `http://localhost:5173`.

## Default demo account

After starting the backend, seed demo data:

```bash
npm run seed
```

Demo login:
- Email: `admin@crm360.com`
- Password: `Admin@123`

The seed creates sample users, customers, leads, tasks and notifications.

## MongoDB
For local MongoDB, the default connection is:

`mongodb://127.0.0.1:27017/crm360`

For MongoDB Atlas, replace `MONGO_URI` in `backend/.env`.

## Project structure

```text
CRM360/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── backend/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── scripts/
    ├── server.js
    └── package.json
```

## Notes
This is a fresh project and does not modify the reference React project. The UI and implementation are designed around the CRM360 major-project requirements.
