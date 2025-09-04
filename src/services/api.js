// ...existing code...
import axios from "axios";

const api = axios.create({
  baseURL: "/api", // <-- use dev-server proxy
  headers: { "Content-Type": "application/json" },
  timeout: 5000,
});

export default {
  getEmployees() {
    return api.get("/employees");
  },
  getEmployee(id) {
    return api.get(`/employees/${id}`);
  },
  createEmployee(payload) {
    return api.post("/employees", payload);
  },
  updateEmployee(id, payload) {
    return api.put(`/employees/${id}`, payload);
  },
  deleteEmployee(id) {
    return api.delete(`/employees/${id}`);
  },
};
