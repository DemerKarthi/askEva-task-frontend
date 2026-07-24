import api from './api';

export const fetchDashboardStats = async () => {
  const response = await api.get('/dashboard/stats');
  return response.data.data;
};

export const fetchRecentJoiners = async () => {
  const response = await api.get('/employees?limit=4&sortBy=joiningDate&sortOrder=desc');
  return response.data.data;
};
