# HSE Management System

Enterprise-grade Health, Safety & Environment (HSE) Management Web Application built with modern technologies.

## 🚀 How to Run

### Backend

```bash
cd HSE-Backend
npm install
npm run start:dev
```

### Frontend

```bash
cd HSE-Frontend
npm install
npm run dev
```

## 🗄️ Database Setup

* Install PostgreSQL
* Create database (e.g. hse_db)

Update .env:

```
DATABASE_URL=postgres://username:password@localhost:5432/hse_db
```

## 🔑 Default Admin Login

Email: admin@example.com
Password: Admin123

(Admin is auto-created when backend starts)

## 📦 Features

* Authentication (JWT + Role-based)
* Incident Management
* CAPA Management
* Training Module
* Dashboard Analytics
