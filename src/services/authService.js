import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
});

export const loginUser = async (data) => {
  return api.post("/auth/login", data);
};

export const signupUser = async (data) => {
  return api.post("/auth/signup", data);
};

export default api;