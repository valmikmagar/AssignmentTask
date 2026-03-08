import axios from 'axios';
import { getToken } from './auth';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = getToken();
  console.log('Request interceptor - Token:', token ? 'present' : 'missing');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log('API Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

export const contentApi = {
  getPublic: async (): Promise<string> => {
    const response = await api.get('/public');
    return response.data;
  },

  getUserContent: async (): Promise<string> => {
    const response = await api.get('/user');
    return response.data;
  },

  getAdminContent: async (): Promise<string> => {
    const response = await api.get('/admin');
    return response.data;
  },
};

