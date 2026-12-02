import axios, { AxiosInstance, AxiosResponse } from 'axios';

// Create configured Axios instance
const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.bookhaven.local/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth token simulation
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('bookhaven_auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    // Handle global API errors gracefully
    console.warn('API Response Warning/Fallback triggered:', error.message);
    return Promise.reject(error);
  }
);

export default api;
