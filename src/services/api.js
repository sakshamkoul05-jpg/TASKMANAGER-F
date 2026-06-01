import axios from "axios";

// base api config
const API = axios.create({
  baseURL: "http://localhost:5000/api/v1",
});

// attach token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// Tasks
export const getTasks = () => API.get("/tasks");
export const getTaskById = (id) => API.get(`/tasks/${id}`);
export const createTask = (formData) => API.post("/tasks", formData);
export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);

// Users
export const getUsers = () => API.get("/users");

export default API;
