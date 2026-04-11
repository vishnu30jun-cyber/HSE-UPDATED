# HSE Management System - Complete Setup & Run Instructions

## 🚀 Project Overview
This is an enterprise-grade Health, Safety & Environment (HSE) Management Web Application built with:
- **Backend**: NestJS (TypeScript) + PostgreSQL + TypeORM
- **Frontend**: React 18 + Vite + Material UI
- **Architecture**: Modular, scalable, production-ready

---

## 📋 Prerequisites

Before you begin, ensure you have installed:

1. **Node.js** (v18+): https://nodejs.org/
2. **PostgreSQL** (v14+): https://www.postgresql.org/download/
3. **Git**: https://git-scm.com/
4. **npm** or **yarn**: Usually comes with Node.js

Verify installation:
```bash
node --version
npm --version
psql --version
```

---

## 🗄️ Database Setup

### Step 1: Create PostgreSQL Database

Open PostgreSQL terminal and run:

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE hse_management;

# Create user (optional)
CREATE USER hse_user WITH PASSWORD 'hse_password';
GRANT ALL PRIVILEGES ON DATABASE hse_management TO hse_user;

# Exit
\q
```

### Step 2: Initialize Database Schema

Run the provided SQL setup script:

```bash
# Navigate to Database folder
cd Database

# Run setup script
psql -U postgres -d hse_management -f setup.sql
```

Or manually:
```bash
psql -U postgres -d hse_management
# Then copy-paste contents of setup.sql
```

---

## 🔧 Backend Setup

### Step 1: Navigate to Backend Folder

```bash
cd HSE-Backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Update `.env` file with your database credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=hse_management

JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_key

PORT=3001
NODE_ENV=development
```

### Step 4: Run Database Migrations (if using TypeORM migrations)

```bash
npm run typeorm migration:run
```

### Step 5: Start Backend Server

```bash
# Development mode (with hot reload)
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

✅ Backend will run on: **http://localhost:3001**
📚 Swagger API Docs: **http://localhost:3001/api/docs**

---

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend Folder

```bash
cd ../HSE-Frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Update `.env` file:

```env
VITE_API_URL=http://localhost:3001/api
```

### Step 4: Start Development Server

```bash
npm run dev
```

✅ Frontend will run on: **http://localhost:5173**

---

## 🔑 Default Login Credentials

After database setup, you can login with:

**Admin User:**
- Email: `admin@example.com`
- Password: `Demopass123`
- Role: ADMIN

**Manager User:**
- Email: `manager@example.com`
- Password: `Demopass123`
- Role: MANAGER

**Regular User:**
- Email: `user@example.com`
- Password: `Demopass123`
- Role: USER

---

## 📂 Project Structure

```
HSE/
├── HSE-Backend/
│   ├── src/
│   │   ├── modules/           # Feature modules
│   │   │   ├── user/
│   │   │   ├── auth/
│   │   │   ├── incident/
│   │   │   ├── capa/
│   │   │   ├── observation/
│   │   │   ├── training/
│   │   │   ├── hira/
│   │   │   ├── audit/
│   │   │   ├── dashboard/
│   │   │   └── file-upload/
│   │   ├── common/
│   │   │   ├── dto/
│   │   │   ├── guards/
│   │   │   ├── filters/
│   │   │   ├── interceptors/
│   │   │   ├── decorators/
│   │   │   └── services/
│   │   ├── config/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
├── HSE-Frontend/
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── context/          # React contexts
│   │   ├── hooks/            # Custom hooks
│   │   ├── types/            # TypeScript types
│   │   ├── utils/            # Utility functions
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── .env
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
└── Database/
    └── setup.sql             # Database schema
```

---

## 🔐 Security Features Implemented

- ✅ JWT Authentication (Access + Refresh Tokens)
- ✅ Role-Based Access Control (RBAC)
- ✅ Password Hashing (bcrypt)
- ✅ Protected Routes
- ✅ Request/Response Interceptors
- ✅ Global Exception Handling
- ✅ Audit Logging
- ✅ Input Validation (class-validator)

---

## 📊 Core Modules

### 1. User & RBAC Module
- User CRUD operations
- Role management (Admin, Manager, User)
- Password management
- User activation/deactivation

### 2. Incident Module
- Create incident reports with auto-generated IDs
- Upload attachments
- Track status (Open → Investigation → Closed)
- Severity levels

### 3. CAPA Module
- Corrective and Preventive Actions
- Auto-generate from incidents
- Progress tracking
- Overdue tracking

### 4. Observation Module
- Unsafe Acts (UA), Unsafe Conditions (UC), Safe Acts (SA)
- Severity tracking
- CAPA assignment

### 5. Training Module
- Training creation and management
- Attendance tracking
- Compliance percentage
- Expiry reminders

### 6. HIRA Module
- Hazard Identification
- Risk Assessment Matrix
- Automatically calculate risk levels
- Approval workflow

### 7. Audit Module
- Audit planning
- Checklist management
- Non-Conformance tracking
- CAPA integration

### 8. Dashboard Module
- Key Performance Indicators (KPIs)
- Incident statistics
- CAPA status overview
- Training compliance
- Charts and visualizations

---

## 🚀 Running the Full Application

### Terminal 1: Start Backend
```bash
cd HSE-Backend
npm run start:dev
```

### Terminal 2: Start Frontend
```bash
cd HSE-Frontend
npm run dev
```

### Access the Application
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Swagger Docs**: http://localhost:3001/api/docs

---

## 🧪 Testing

### Backend Testing
```bash
cd HSE-Backend

# Run unit tests
npm run test

# Run test with coverage
npm run test:cov

# Run e2e tests
npm run test:e2e
```

### Frontend Testing
```bash
cd HSE-Frontend

# Type checking
npm run type-check
```

---

## 📦 Building for Production

### Backend
```bash
cd HSE-Backend
npm run build
```

### Frontend
```bash
cd HSE-Frontend
npm run build
```

---

## 🐛 Troubleshooting

### "Cannot connect to database"
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists: `psql -U postgres -l`

### "Port already in use"
- Backend (3001): `lsof -i :3001` and kill process
- Frontend (5173): `lsof -i :5173` and kill process

### "Module not found errors"
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### "Token expired"
- The app automatically refreshes tokens
- If issue persists, clear localStorage and re-login

---

## 📚 API Documentation

After starting the backend, visit: **http://localhost:3001/api/docs**

All endpoints are documented with Swagger UI.

---

## 🔄 Common API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Incidents
- `GET /api/incidents` - List incidents
- `POST /api/incidents` - Create incident
- `GET /api/incidents/:id` - Get incident details
- `PUT /api/incidents/:id` - Update incident

### CAPA
- `GET /api/capas` - List CAPAs
- `POST /api/capas` - Create CAPA
- `PUT /api/capas/:id/progress` - Update progress

### Dashboard
- `GET /api/dashboard/kpis` - Get KPIs
- `GET /api/dashboard/incident-stats` - Incident statistics
- `GET /api/dashboard/capa-stats` - CAPA statistics

---

## 📝 Environment Files

### Backend .env
```
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=hse_management
JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=7d
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRATION=30d
PORT=3001
NODE_ENV=development
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
CORS_ORIGIN=http://localhost:5173,http://localhost:3000
```

### Frontend .env
```
VITE_API_URL=http://localhost:3001/api
```

---

## 🤝 Contributing

To extend the system:

1. **Add new modules** following the existing modular structure
2. **Update database schema** and create migrations
3. **Create corresponding frontend pages**
4. **Add API routes** with proper authentication
5. **Test thoroughly** before deployment

---

## 📞 Support & Documentation

For more information, refer to:
- NestJS Docs: https://docs.nestjs.com/
- TypeORM Docs: https://typeorm.io/
- React Docs: https://react.dev/
- Material UI Docs: https://mui.com/

---

## ✨ Features Checklist

- ✅ User authentication with JWT
- ✅ Role-based access control
- ✅ Incident management with file uploads
- ✅ CAPA tracking and management
- ✅ Observation system (UA/UC/SA)
- ✅ Training management and compliance
- ✅ HIRA (Risk Assessment)
- ✅ Audit module with non-conformances
- ✅ Dashboard with KPIs
- ✅ Pagination and filtering
- ✅ Global error handling
- ✅ Audit logging
- ✅ Responsive Material UI
- ✅ Production-ready code

---

## 📄 License

This project is proprietary and confidential.

---

**Happy coding! 🚀**
