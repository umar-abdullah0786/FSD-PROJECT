import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: { 'X-Requested-With': 'CampusFlow' },
  timeout: 15000,
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    if (status === 401 && !error.config.url.startsWith('/auth/')) {
      window.dispatchEvent(new Event('campusflow:unauthorized'));
    }
    const message =
      error.response?.data?.message || 'Cannot reach the server. Check that the API is running and try again.';
    return Promise.reject(Object.assign(new Error(message), { status }));
  },
);

export default api;
