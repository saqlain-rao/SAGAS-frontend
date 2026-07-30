import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    // Check if it's an old demo token
    if (token && (token === 'mock-access-token' || token === 'mock-refresh-token')) {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      return config; // Don't send invalid token
    }
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    // Handle 400 validation errors
    if (error.response?.status === 400) {
      console.error('Validation Error:', error.response?.data?.message || 'Invalid request data');
    }
    
    // Only handle token refresh for specific 401 errors
    if (error.response?.status === 401 && typeof window !== 'undefined' && !error.config._skipAuth) {
      const refreshToken = localStorage.getItem('refreshToken');
      
      // Check if it's an old demo refresh token
      if (refreshToken && (refreshToken === 'mock-access-token' || refreshToken === 'mock-refresh-token')) {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        // Clear invalid tokens and redirect to login
        if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
      
      if (refreshToken && !error.config._retry) {
        error.config._retry = true;
        try {
          const { data } = await axios.post(`${API_URL}/auth/refresh-token`, { refreshToken });
          localStorage.setItem('token', data.data.token);
          error.config.headers.Authorization = `Bearer ${data.data.token}`;
          return api(error.config);
        } catch {
          // Only clear tokens on refresh failure
          localStorage.removeItem('token');
          localStorage.removeItem('refreshToken');
          // Redirect to login on refresh failure
          if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
            window.location.href = '/login';
          }
        }
      } else if (!refreshToken) {
        // No refresh token available, clear auth state
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        // Redirect to login if no refresh token
        if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;