-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create users table
CREATE TABLE IF NOT EXISTS "users" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "firstName" varchar NOT NULL,
  "lastName" varchar NOT NULL,
  "email" varchar UNIQUE NOT NULL,
  "password" varchar NOT NULL,
  "role" varchar NOT NULL CHECK (role IN ('ADMIN', 'MANAGER', 'USER')),
  "isActive" boolean DEFAULT true,
  "department" varchar,
  "phone" varchar,
  "lastLogin" timestamp,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamp DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON "users"("email");
CREATE INDEX idx_users_role ON "users"("role");

-- Create incidents table
CREATE TABLE IF NOT EXISTS "incidents" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "incidentId" varchar UNIQUE NOT NULL,
  "category" varchar NOT NULL,
  "date" timestamp NOT NULL,
  "location" varchar NOT NULL,
  "description" text NOT NULL,
  "status" varchar DEFAULT 'OPEN',
  "severity" varchar,
  "investigationNotes" text,
  "rootCause" text,
  "capaGenerated" boolean DEFAULT false,
  "createdById" uuid NOT NULL,
  "assignedToId" uuid,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("createdById") REFERENCES "users"("id")
);

CREATE INDEX idx_incidents_status ON "incidents"("status");
CREATE INDEX idx_incidents_createdAt ON "incidents"("createdAt");

-- Create CAPAs table
CREATE TABLE IF NOT EXISTS "capas" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "capaId" varchar UNIQUE NOT NULL,
  "title" varchar NOT NULL,
  "description" text,
  "incidentId" uuid,
  "assignedToId" uuid,
  "status" varchar DEFAULT 'PENDING',
  "dueDate" timestamp NOT NULL,
  "completionDate" timestamp,
  "actionTaken" text,
  "progressPercentage" integer DEFAULT 0,
  "remarks" text,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("incidentId") REFERENCES "incidents"("id"),
  FOREIGN KEY ("assignedToId") REFERENCES "users"("id")
);

CREATE INDEX idx_capas_status ON "capas"("status");
CREATE INDEX idx_capas_assignedToId ON "capas"("assignedToId");

-- Create observations table
CREATE TABLE IF NOT EXISTS "observations" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "observationId" varchar UNIQUE NOT NULL,
  "type" varchar NOT NULL,
  "description" text NOT NULL,
  "location" varchar NOT NULL,
  "severity" varchar,
  "createdById" uuid NOT NULL,
  "status" varchar,
  "assignedCapaId" uuid,
  "remarks" text,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("createdById") REFERENCES "users"("id")
);

-- Create trainings table
CREATE TABLE IF NOT EXISTS "trainings" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "title" varchar NOT NULL,
  "description" text NOT NULL,
  "startDate" timestamp NOT NULL,
  "endDate" timestamp NOT NULL,
  "location" varchar NOT NULL,
  "trainer" varchar,
  "status" varchar DEFAULT 'SCHEDULED',
  "createdById" uuid NOT NULL,
  "duration" integer,
  "category" varchar,
  "expiryDate" timestamp,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("createdById") REFERENCES "users"("id")
);

-- Create training_attendance table
CREATE TABLE IF NOT EXISTS "training_attendance" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "trainingId" varchar NOT NULL,
  "userId" varchar NOT NULL,
  "attended" boolean DEFAULT false,
  "score" integer,
  "certificateUrl" varchar,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP
);

-- Create risk_assessments table
CREATE TABLE IF NOT EXISTS "risk_assessments" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "assessmentId" varchar UNIQUE NOT NULL,
  "title" varchar NOT NULL,
  "description" text NOT NULL,
  "department" varchar NOT NULL,
  "date" timestamp NOT NULL,
  "status" varchar DEFAULT 'DRAFT',
  "createdById" uuid NOT NULL,
  "approvedById" uuid,
  "approvalDate" timestamp,
  "reviewDate" timestamp,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("createdById") REFERENCES "users"("id")
);

-- Create hira_hazards table
CREATE TABLE IF NOT EXISTS "hira_hazards" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "hazard" varchar NOT NULL,
  "potentialEffect" varchar NOT NULL,
  "existingControls" varchar NOT NULL,
  "riskLevel" varchar NOT NULL,
  "likelihood" integer NOT NULL,
  "severity" integer NOT NULL,
  "proposedControls" text,
  "residualRisk" varchar,
  "assessmentId" uuid NOT NULL,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("assessmentId") REFERENCES "risk_assessments"("id")
);

-- Create audits table
CREATE TABLE IF NOT EXISTS "audits" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "auditId" varchar UNIQUE NOT NULL,
  "title" varchar NOT NULL,
  "description" text,
  "auditDate" timestamp NOT NULL,
  "department" varchar NOT NULL,
  "status" varchar DEFAULT 'SCHEDULED',
  "auditedById" uuid NOT NULL,
  "findings" text,
  "totalNonConformances" integer DEFAULT 0,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("auditedById") REFERENCES "users"("id")
);

-- Create audit_items table
CREATE TABLE IF NOT EXISTS "audit_items" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "checklistItem" varchar NOT NULL,
  "category" varchar NOT NULL,
  "findingStatus" varchar DEFAULT 'NOT_APPLICABLE',
  "remarks" text,
  "auditId" uuid NOT NULL,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("auditId") REFERENCES "audits"("id")
);

-- Create non_conformances table
CREATE TABLE IF NOT EXISTS "non_conformances" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "ncId" varchar UNIQUE NOT NULL,
  "description" text NOT NULL,
  "severity" varchar NOT NULL,
  "status" varchar DEFAULT 'OPEN',
  "capaId" uuid,
  "dueDate" timestamp,
  "remarks" text,
  "auditId" uuid NOT NULL,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("auditId") REFERENCES "audits"("id")
);

-- Create file_attachments table
CREATE TABLE IF NOT EXISTS "file_attachments" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "originalName" varchar NOT NULL,
  "fileName" varchar NOT NULL,
  "fileUrl" varchar NOT NULL,
  "mimeType" varchar NOT NULL,
  "size" integer NOT NULL,
  "incidentId" uuid,
  "observationId" uuid,
  "createdAt" timestamp DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("incidentId") REFERENCES "incidents"("id") ON DELETE CASCADE,
  FOREIGN KEY ("observationId") REFERENCES "observations"("id") ON DELETE CASCADE
);

-- Seed admin user (password: Demopass123 - hashed with bcrypt)
INSERT INTO "users" ("id", "email", "firstName", "lastName", "password", "role", "department", "isActive", "createdAt", "updatedAt")
VALUES (
  '550e8400-e29b-41d4-a716-446655440000',
  'admin@example.com',
  'Admin',
  'User',
  '$2a$10$2.0t5Xp0aGY4Uq3uvL0W2uWv0mVZl2Ql1HhNL5IrUvKQaQlF4zYti',
  'ADMIN',
  'Administration',
  true,
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
);

-- Seed manager and regular users
INSERT INTO "users" ("email", "firstName", "lastName", "password", "role", "department", "isActive")
VALUES
  ('manager@example.com', 'Manager', 'User', '$2a$10$2.0t5Xp0aGY4Uq3uvL0W2uWv0mVZl2Ql1HhNL5IrUvKQaQlF4zYti', 'MANAGER', 'Operations', true),
  ('user@example.com', 'Regular', 'User', '$2a$10$2.0t5Xp0aGY4Uq3uvL0W2uWv0mVZl2Ql1HhNL5IrUvKQaQlF4zYti', 'USER', 'Operations', true);

COMMIT;
