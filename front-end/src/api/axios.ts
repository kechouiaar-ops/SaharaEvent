import axios from 'axios';
import { toast } from 'sonner';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Request interceptor for API calls
api.interceptors.request.use(
  async config => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    Promise.reject(error)
  }
);

// Response interceptor for API calls
api.interceptors.response.use((response) => {
  return response
}, async function (error) {
  const originalRequest = error.config;
  if (error.response) {
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // Handle token expiration, logout user, etc.
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
      toast.error('Session expirée, veuillez vous reconnecter.');
    } else if (error.response.status === 403) {
      toast.error('Vous n\'êtes pas autorisé à effectuer cette action.');
    } else if (error.response.status >= 500) {
      toast.error('Erreur serveur. Veuillez réessayer plus tard.');
    }
  } else {
    toast.error('Erreur de connexion au serveur.');
  }
  return Promise.reject(error);
});

export default api;
