import api from './api';

export const fetchActivities = async (params = {}) => {
  const { data } = await api.get('/activities', { params });
  return data.data; 
};
