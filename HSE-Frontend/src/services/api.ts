import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:3001';

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });

          localStorage.setItem('accessToken', response.data.accessToken);
          api.defaults.headers.common['Authorization'] = `Bearer ${response.data.accessToken}`;

          return api(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  refresh: (refreshToken: string) =>
    api.post('/auth/refresh', { refreshToken }),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

// User APIs
export const userAPI = {
  createUser: (userData: any) => api.post('/users', userData),
  getUsers: (page = 1, limit = 10, search = '') =>
    api.get('/users', { params: { page, limit, search } }),
  getUserById: (id: string) => api.get(`/users/${id}`),
  updateUser: (id: string, userData: any) => api.put(`/users/${id}`, userData),
  deleteUser: (id: string) => api.delete(`/users/${id}`),
  changePassword: (id: string, oldPassword: string, newPassword: string) =>
    api.post(`/users/${id}/change-password`, { oldPassword, newPassword }),
  getUsersByRole: (role: string) => api.get(`/users/role/${role}`),
};

// Incident APIs
export const incidentAPI = {
  create: (incidentData: any, files?: File[]) => {
    const formData = new FormData();
    Object.keys(incidentData).forEach(key => {
      formData.append(key, incidentData[key]);
    });
    if (files) {
      files.forEach(file => formData.append('files', file));
    }
    return api.post('/incidents', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getAll: (page = 1, limit = 10, filters: any = {}) =>
    api.get('/incidents', { params: { page, limit, ...filters } }),
  getById: (id: string) => api.get(`/incidents/${id}`),
  update: (id: string, data: any, files?: File[]) => {
    if (!files || files.length === 0) {
      return api.put(`/incidents/${id}`, data);
    }

    const formData = new FormData();
    Object.keys(data).forEach(key => {
      formData.append(key, data[key]);
    });
    files.forEach(file => formData.append('files', file));

    return api.put(`/incidents/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  delete: (id: string) => api.delete(`/incidents/${id}`),
};

// CAPA APIs
export const capaAPI = {
  create: (capaData: any) => api.post('/capas', capaData),
  getAll: (page = 1, limit = 10, filters: any = {}) =>
    api.get('/capas', { params: { page, limit, ...filters } }),
  getById: (id: string) => api.get(`/capas/${id}`),
  update: (id: string, data: any) => api.put(`/capas/${id}/progress`, data),
  getOpenCount: () => api.get('/capas/stats/open-count'),
  getOverdue: () => api.get('/capas/stats/overdue'),
};

// Observation APIs
export const observationAPI = {
  create: (obsData: any) => api.post('/observations', obsData),
  getAll: (page = 1, limit = 10, filters: any = {}) =>
    api.get('/observations', { params: { page, limit, ...filters } }),
  getById: (id: string) => api.get(`/observations/${id}`),
  update: (id: string, data: any) => api.put(`/observations/${id}`, data),
};

// Training APIs
export const trainingAPI = {
  create: (trainingData: any) => api.post('/training', trainingData),
  getAll: (page = 1, limit = 10, filters: any = {}) =>
    api.get('/training', { params: { page, limit, ...filters } }),
  getById: (id: string) => api.get(`/training/${id}`),
  update: (id: string, data: any) => api.put(`/training/${id}`, data),
  delete: (id: string) => api.delete(`/training/${id}`),
  getParticipants: (id: string) => api.get(`/training/${id}/participants`),
  recordAttendance: (trainingId: string, attendanceData: any) =>
    api.post(`/training/${trainingId}/attendance`, attendanceData),
  getCompliance: (userId: string) => api.get(`/training/stats/compliance/${userId}`),
  getExpiring: () => api.get('/training/stats/expiring'),
};

// HIRA APIs
export const hiraAPI = {
  create: (hiraData: any) => api.post('/hiras', hiraData),
  getAll: (page = 1, limit = 10, filters: any = {}) =>
    api.get('/hiras', { params: { page, limit, ...filters } }),
  getById: (id: string) => api.get(`/hiras/${id}`),
  update: (id: string, data: any) => api.put(`/hiras/${id}`, data),
};

// Audit APIs
export const auditAPI = {
  create: (auditData: any) => api.post('/audits', auditData),
  getAll: (page = 1, limit = 10, filters: any = {}) =>
    api.get('/audits', { params: { page, limit, ...filters } }),
  getById: (id: string) => api.get(`/audits/${id}`),
  update: (id: string, data: any) => api.put(`/audits/${id}`, data),
  recordFinding: (findingData: any) => api.post(`/audits/${findingData.auditId}/findings`, findingData),
  createNC: (ncData: any) => api.post(`/audits/${ncData.auditId}/non-conformances`, ncData),
  getNonConformances: (auditId: string) => api.get(`/audits/${auditId}/non-conformances`),
};

// Dashboard APIs
export const dashboardAPI = {
  getKPIs: () => api.get('/dashboard/kpis'),
  getIncidentStats: () => api.get('/dashboard/incident-stats'),
  getCAPAStats: () => api.get('/dashboard/capa-stats'),
};

// File Upload APIs
export const fileAPI = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default api;
