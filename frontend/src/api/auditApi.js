import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
});

export const startAudit = async (data) => {
  return api.post("/audit", data);
};

export const getAudit = async (id) => {
  return api.get(`/audit/${id}`);
};

export default api;