import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to include token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API endpoints
export const authAPI = {
  login: (username, password) =>
    api.post('/login', { username, password }),
  getDemoCredentials: () =>
    api.get('/demo-credentials')
};

// Customers API endpoints
export const customersAPI = {
  getAll: () =>
    api.get('/customers'),
  getById: (id) =>
    api.get(`/customers/${id}`),
  getMatches: (customerId, limit = 10) =>
    api.get(`/customers/${customerId}/matches`, { params: { limit } }),
  sendMatch: (customerId, suggestedId) =>
    api.post('/matches/send', { customerId, suggestedId }),
  updateNotes: (customerId, notes) =>
    api.put(`/customers/${customerId}/notes`, { notes }),
  search: (query) =>
    api.get('/search', { params: { q: query } })
};

export default api;
