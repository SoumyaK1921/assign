import axios from 'axios';

// Axios instance with base URL
const api = axios.create({
  baseURL: '/api', // proxy will redirect to backend
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;