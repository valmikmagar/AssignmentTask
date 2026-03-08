import axios from 'axios';
import { LoginRequest, RegisterRequest, AuthResponse } from '../types';

const API_URL = '/api/auth';

export const authApi = {
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    console.log('Registering with:', data);
    const response = await axios.post(`${API_URL}/register`, data);
    console.log('Register response:', response.data);
    return response.data;
  },

  login: async (data: LoginRequest): Promise<AuthResponse> => {
    console.log('Logging in with:', data);
    const response = await axios.post(`${API_URL}/login`, data);
    console.log('Login response:', response.data);
    return response.data;
  },
};

export const getToken = (): string | null => localStorage.getItem('token');

export const setToken = (token: string): void => {
  console.log('Setting token:', token ? 'present' : 'missing');
  localStorage.setItem('token', token);
};

export const getUserRole = (): string | null => localStorage.getItem('role');

export const setUserRole = (role: string): void => {
  console.log('Setting role:', role);
  localStorage.setItem('role', role);
};

export const removeToken = (): void => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
};

