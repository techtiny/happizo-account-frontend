import axios from 'axios';

const BACKEND = process.env.REACT_APP_API_URL || `http://${window.location.hostname}:8084/api`;

const api = axios.create({
  baseURL: BACKEND,
  headers: { 'Content-Type': 'application/json' },
});

export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
  getProjectExpenses: () => api.get('/dashboard/project-expenses'),
};

export const pwjDocsApi = {
  getDocs: (projectId) => api.get('/expenses/pwj-docs', { params: projectId ? { projectId } : {} }),
};

export const expenseItemsApi = {
  getByProjectAndCategory: (projectId, category) => api.get(`/expenses/${projectId}/${category}`),
  getSummary: (projectId, category) => api.get(`/expenses/${projectId}/${category}/summary`),
  create: (data) => api.post('/expenses', data),
  update: (id, data) => api.put(`/expenses/${id}`, data),
  delete: (id) => api.delete(`/expenses/${id}`),
};

export const projectsApi = {
  getAll: () => api.get('/projects'),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
};

export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatLakh = (amount) => {
  if (!amount && amount !== 0) return '₹0';
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
  if (amount >= 100000)   return `₹${(amount / 100000).toFixed(1)}L`;
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const salesApi = {
  getAll:     ()        => api.get('/sales'),
  getById:    (id)      => api.get(`/sales/${id}`),
  getSummary: ()        => api.get('/sales/summary'),
  create:     (data)    => api.post('/sales', data),
  update:     (id,data) => api.put(`/sales/${id}`, data),
  delete:     (id)      => api.delete(`/sales/${id}`),
};

export default api;
