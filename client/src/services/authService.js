import { api } from './api.js';
export const login = (body) => api('/auth/login', { method: 'POST', body });
export const register = (body) => api('/auth/register', { method: 'POST', body });
export const getProfile = () => api('/profile');
