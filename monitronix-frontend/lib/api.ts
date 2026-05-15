import axios from 'axios';

// Create a configured Axios instance
const api = axios.create({
  // Base URL points to the Next.js API proxy defined in next.config.ts
  // which forwards /api/backend/* to http://localhost:8080/api/*
  baseURL: '/api/backend',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Automatically attach the JWT token to every request
api.interceptors.request.use(
  (config) => {
    // Only access localStorage if running in the browser
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('mx_token');
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Global error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Optional: Log out the user if the backend returns 401 Unauthorized
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      // Avoid redirecting if we are already on the login page
      if (window.location.pathname !== '/portal/login') {
        localStorage.removeItem('mx_token');
        localStorage.removeItem('mx_user');
        window.location.href = '/portal/login';
      }
    }
    
    // Normalize error messages from our specific backend ApiResponse structure
    const backendMessage = error.response?.data?.message;
    if (backendMessage) {
      error.message = backendMessage;
    }
    
    return Promise.reject(error);
  }
);

export default api;
