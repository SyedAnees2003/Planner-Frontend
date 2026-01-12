import axios from "axios";
import { API_URL } from '/Task 02 - Planner Application/planner-frontend/src/config';

const api = axios.create({
  baseURL: {API_URL}
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
