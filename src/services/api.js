import axios from 'axios';
import { store } from '../redux/store';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// STEP 2: Interceptor runs automatically before every outgoing HTTP request
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config; // Mandatory: returns modified config back to Axios
});

export default api;