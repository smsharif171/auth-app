import axios from 'axios';

// 🔁 Replace these with your teammates' actual API details
const API_BASE_URL = 'https://your-team-backend.com/api';
const API_KEY = 'your-api-key-here';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'API-Key': API_KEY,
  },
});

// Notice: each function sends the data as the second argument to api.post()
export const signIn = (email, password) => api.post('/auth/login', { email, password });
export const signup = (name, email, password) => api.post('/auth/signup', { name, email, password });
export const forgotPassword = (email) => api.post('/auth/forgot-password', { email });

export default api;