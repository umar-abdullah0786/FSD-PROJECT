import api from './api';

export const complaintService = {
  create: (data) => api.post('/complaints', data),
  mine: (params) => api.get('/complaints/my', { params }),
  summary: () => api.get('/complaints/summary'),
  get: (id) => api.get(`/complaints/${id}`),
  history: (id) => api.get(`/complaints/${id}/history`),
  suggest: (data) => api.post('/classification/suggest', data),
  notifications: () => api.get('/notifications'),
  categories: () => api.get('/categories'),
};
