import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

export const downloadService = {
  create: (url, format = "mp4") =>
    api.post("/downloads", { url, format }).then((r) => r.data),

  list: (params = {}) =>
    api.get("/downloads", { params }).then((r) => r.data),

  get: (id) =>
    api.get(`/downloads/${id}`).then((r) => r.data),

  delete: (id) =>
    api.delete(`/downloads/${id}`).then((r) => r.data),

  getFileUrl: (id) => `/api/downloads/${id}/file`,

  getInfo: (url) =>
    api.post("/info", { url }).then((r) => r.data),
};

export default api;
