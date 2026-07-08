import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

export const getCertifications = () => api.get('/certifications');
export const getProjects = () => api.get('/projects');
export const submitContact = (data) => api.post('/contact', data);

export default api;
