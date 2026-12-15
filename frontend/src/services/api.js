import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'portfolio_admin_token';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch {
    // Ignore storage access errors
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'An unexpected network error occurred';
    return Promise.reject(new Error(message));
  }
);

const createResourceApi = (endpoint) => ({
  getAll: async (params = {}) => {
    const { data } = await apiClient.get(endpoint, { params });
    return data.data;
  },
  getOne: async (id) => {
    const { data } = await apiClient.get(`${endpoint}/${id}`);
    return data.data;
  },
  create: async (payload) => {
    const { data } = await apiClient.post(endpoint, payload);
    return data.data;
  },
  update: async (id, payload) => {
    const { data } = await apiClient.put(`${endpoint}/${id}`, payload);
    return data.data;
  },
  remove: async (id) => {
    const { data } = await apiClient.delete(`${endpoint}/${id}`);
    return data.data;
  },
});

export const portfolioApi = {
  get: async () => {
    const { data } = await apiClient.get('/portfolio');
    return data.data;
  },
  update: async (payload) => {
    const { data } = await apiClient.put('/portfolio', payload);
    return data.data;
  },
};

export const projectsApi = createResourceApi('/projects');
export const skillsApi = createResourceApi('/skills');
export const educationApi = createResourceApi('/education');
export const certificationsApi = createResourceApi('/certifications');
export const experienceApi = createResourceApi('/experience');

export const contactApi = {
  submit: async (payload) => {
    const { data } = await apiClient.post('/contact', payload);
    return data;
  },
  getAll: async (params = {}) => {
    const { data } = await apiClient.get('/contact', { params });
    return data.data;
  },
  updateStatus: async (id, status) => {
    const { data } = await apiClient.patch(`/contact/${id}/status`, { status });
    return data.data;
  },
  remove: async (id) => {
    const { data } = await apiClient.delete(`/contact/${id}`);
    return data.data;
  },
};

export const adminApi = {
  login: async (credentials) => {
    const { data } = await apiClient.post('/auth/login', credentials);
    return data.data;
  },
  getMe: async () => {
    const { data } = await apiClient.get('/auth/me');
    return data.data;
  },
  updatePassword: async (payload) => {
    const { data } = await apiClient.put('/auth/password', payload);
    return data;
  },
  getStats: async () => {
    const { data } = await apiClient.get('/dashboard/stats');
    return data.data;
  },
};
