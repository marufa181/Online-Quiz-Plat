import api from './api';

export async function login(payload) {
  const response = await api.post('/auth/login', payload);
  return response.data.data;
}

export async function register(payload) {
  const response = await api.post('/auth/register', payload);
  return response.data.data;
}

export async function fetchMe(token) {
  const response = await api.get('/auth/me', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data.data;
}
