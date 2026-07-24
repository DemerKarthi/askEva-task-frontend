import api from './api';

export const fetchAnnouncements = async (params = {}) => {
  const { data } = await api.get('/announcements', { params });
  return data.data; 
};

export const createAnnouncement = async (announcementData) => {
  const { data } = await api.post('/announcements', announcementData);
  return data.data;
};

export const updateAnnouncement = async (id, announcementData) => {
  const { data } = await api.put(`/announcements/${id}`, announcementData);
  return data.data;
};

export const deleteAnnouncement = async (id) => {
  const { data } = await api.delete(`/announcements/${id}`);
  return data.data;
};
