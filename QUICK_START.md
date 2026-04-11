# HSE Management System - Quick Start Guide

## ⚡ 30-Second Quick Start

### Prerequisites Check
```bash
node --version    # Should be v18+
npm --version     # Should be v9+
psql --version    # Should be v14+
```

### 1. Database Setup (5 minutes)
```bash
# Start PostgreSQL and create database
psql -U postgres

# In PostgreSQL terminal:
CREATE DATABASE hse_management;
\q

# Apply schema
psql -U postgres -d hse_management -f Database/setup.sql
```

### 2. Start Backend (2 minutes)
```bash
cd HSE-Backend
npm install
npm run start:dev
```
✅ Backend running: **http://localhost:3001**

### 3. Start Frontend (2 minutes - in new terminal)
```bash
cd HSE-Frontend
npm install
npm run dev
```
✅ Frontend running: **http://localhost:5173**

### 4. Login
- **URL**: http://localhost:5173
- **Email**: admin@example.com
- **Password**: Demopass123

---

## 📊 System Architecture

```
┌─────────────────┐
│   React UI      │
│  (Port 5173)    │
└────────┬────────┘
         │ HTTP
         ↓
┌─────────────────┐        ┌──────────────┐
│  NestJS API     │───────→│  PostgreSQL  │
│  (Port 3001)    │        │  (Port 5432) │
└─────────────────┘        └──────────────┘
```

---

## 🗂️ Key Files

### Backend
- `HSE-Backend/src/app.module.ts` - Main application module
- `HSE-Backend/src/main.ts` - Application entry point
- `HSE-Backend/.env` - Environment configuration
- `HSE-Backend/src/modules/*/` - Feature modules

### Frontend
- `HSE-Frontend/src/App.tsx` - Main App component
- `HSE-Frontend/src/main.tsx` - React entry point
- `HSE-Frontend/src/pages/` - Page components
- `HSE-Frontend/.env` - API configuration

### Database
- `Database/setup.sql` - Complete schema setup

---

## 🔑 Module Routes

| Module | Route | Features |
|--------|-------|----------|
| Dashboard | `/dashboard` | KPIs, Statistics |
| Incidents | `/incidents` | Create, List, Track |
| CAPA | `/capas` | Track Actions |
| Observation | `/observations` | UA/UC/SA |
| Training | `/trainings` | Manage & Compliance |
| HIRA | `/hiras` | Risk Assessment |
| Audit | `/audits` | Audit Trail |

---

## 🔐 User Roles

| Role | Permissions |
|------|-------------|
| ADMIN | Full access, User management |
| MANAGER | Create items, Manage teams |
| USER | View, Report incidents |

---

## 🐛 Quick Fixes

| Issue | Solution |
|-------|----------|
| Port 3001 in use | `lsof -i :3001` then `kill -9 <PID>` |
| Port 5173 in use | `lsof -i :5173` then `kill -9 <PID>` |
| DB connection error | Check `.env` credentials |
| Modules not found | Run `npm install` in the folder |
| Token expired | Clear localStorage and re-login |

---

## 📚 API Examples

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Demopass123"}'
```

### Get Dashboard KPIs
```bash
curl -X GET http://localhost:3001/api/dashboard/kpis \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Create Incident
```bash
curl -X POST http://localhost:3001/api/incidents \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "category":"NEAR_MISS",
    "date":"2024-01-15",
    "location":"Floor A",
    "description":"Test",
    "severity":"HIGH"
  }'
```

---

## 📆 Database Reset

To reset the database:
```bash
psql -U postgres -d hse_management
DROP TABLE IF EXISTS file_attachments CASCADE;
DROP TABLE IF EXISTS non_conformances CASCADE;
DROP TABLE IF EXISTS audit_items CASCADE;
DROP TABLE IF EXISTS audits CASCADE;
DROP TABLE IF EXISTS hira_hazards CASCADE;
DROP TABLE IF EXISTS risk_assessments CASCADE;
DROP TABLE IF EXISTS training_attendance CASCADE;
DROP TABLE IF EXISTS trainings CASCADE;
DROP TABLE IF EXISTS observations CASCADE;
DROP TABLE IF EXISTS capas CASCADE;
DROP TABLE IF EXISTS incidents CASCADE;
DROP TABLE IF EXISTS users CASCADE;
\q

# Then re-run setup
psql -U postgres -d hse_management -f Database/setup.sql
```

---

## 🚀 Production Deployment Checklist

- [ ] Set strong JWT secrets
- [ ] Configure CORS properly
- [ ] Enable HTTPS
- [ ] Set `NODE_ENV=production`
- [ ] Configure database backups
- [ ] Setup file upload security
- [ ] Enable rate limiting
- [ ] Setup monitoring & logging
- [ ] Test all authentication flows
- [ ] Verify data encryption

---

## 📞 Support Resources

- **NestJS**: https://docs.nestjs.com/
- **React**: https://react.dev/
- **Material UI**: https://mui.com/
- **TypeORM**: https://typeorm.io/
- **PostgreSQL**: https://www.postgresql.org/docs/

---

## ✅ Verification Checklist

After setup, verify these work:

- [ ] Can login with `admin@example.com` / `Demopass123`
- [ ] Dashboard shows KPIs
- [ ] Can create an incident
- [ ] Can create a CAPA
- [ ] File upload works
- [ ] All navigation menu items work
- [ ] Logout works properly
- [ ] Can refresh page and stay logged in
- [ ] Swagger API docs at `/api/docs`

---

**Last Updated**: January 2025
**Version**: 1.0.0
**Status**: Production Ready ✅
