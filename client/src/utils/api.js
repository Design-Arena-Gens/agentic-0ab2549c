import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || '/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const api = {
  // Food APIs
  getFeaturedFoods: () => axios.get(`${API_URL}/food/featured`),
  getAllFoods: () => axios.get(`${API_URL}/food`),
  getRecommendations: (disease) =>
    axios.get(`${API_URL}/food/recommend/${disease}`, { headers: getAuthHeader() }),

  // Health APIs
  logHealth: (data) =>
    axios.post(`${API_URL}/health/log`, data, { headers: getAuthHeader() }),
  getHealthLogs: () =>
    axios.get(`${API_URL}/health/logs`, { headers: getAuthHeader() }),
  getHealthStats: () =>
    axios.get(`${API_URL}/health/stats`, { headers: getAuthHeader() }),

  // User APIs
  getUserProfile: () =>
    axios.get(`${API_URL}/user/profile`, { headers: getAuthHeader() }),
  updateUserProfile: (data) =>
    axios.put(`${API_URL}/user/profile`, data, { headers: getAuthHeader() })
};
