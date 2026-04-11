// User Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'USER';
  isActive: boolean;
  department?: string;
  phone?: string;
  createdAt: Date;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// Incident Types
export interface Incident {
  id: string;
  incidentId: string;
  category: 'NEAR_MISS' | 'ACCIDENT' | 'HAZARD' | 'INJURY' | 'OTHER';
  date: Date;
  location: string;
  description: string;
  status: 'OPEN' | 'INVESTIGATION' | 'CLOSED';
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  createdBy: User;
  createdAt: Date;
}

// CAPA Types
export interface CAPA {
  id: string;
  capaId: string;
  title: string;
  description?: string;
  incidentId?: string;
  assignedTo: User;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CLOSED';
  dueDate: Date;
  progressPercentage: number;
  createdAt: Date;
}

// Observation Types
export interface Observation {
  id: string;
  observationId: string;
  type: 'UA' | 'UC' | 'SA';
  description: string;
  location: string;
  severity?: 'LOW' | 'MEDIUM' | 'HIGH';
  createdBy: User;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
  createdAt: Date;
}

// Training Types
export interface Training {
  id: string;
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location: string;
  trainer?: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  duration?: number;
  category?: string;
  expiryDate?: Date;
  createdAt: Date;
}

// Audit Types
export interface Audit {
  id: string;
  auditId: string;
  title: string;
  description?: string;
  auditDate: Date;
  department: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CLOSED';
  auditedBy: User;
  totalNonConformances: number;
  createdAt: Date;
}

// HIRA Types
export interface RiskAssessment {
  id: string;
  assessmentId: string;
  title: string;
  description: string;
  department: string;
  date: Date;
  status: 'DRAFT' | 'IN_PROGRESS' | 'APPROVED' | 'CLOSED';
  createdBy: User;
  createdAt: Date;
}

// Dashboard KPIs
export interface DashboardKPIs {
  incidents: {
    total: number;
    open: number;
    closed: number;
    last30Days: number;
  };
  capas: {
    total: number;
    open: number;
    completed: number;
    openPercentage: number;
  };
  trainings: {
    total: number;
    completed: number;
    compliance: number;
  };
  audits: {
    total: number;
    completed: number;
  };
  observations: {
    total: number;
    open: number;
  };
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
