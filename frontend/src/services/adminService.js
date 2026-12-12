import api from './api';

export const adminService = {
  dashboard: () => api.get('/admin/dashboard'),
  complaints: (params) => api.get('/admin/complaints', { params }),
  complaint: (id) => api.get(`/admin/complaints/${id}`),
  updateCategory: (id, data) => api.patch(`/admin/complaints/${id}/category`, data),
  updateStatus: (id, data) => api.patch(`/admin/complaints/${id}/status`, data),
};
