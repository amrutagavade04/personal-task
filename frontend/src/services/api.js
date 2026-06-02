import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:7000/api",
});

// ✅ Attach token in every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  console.log("Sending Token:", token); 

  if (token) {
    req.headers.Authorization = `Bearer ${token}`; 
  }

  return req;
});

export default API;