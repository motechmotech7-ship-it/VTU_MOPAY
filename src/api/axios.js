import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach auth token to every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("vtu_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize errors & handle unauthorized responses globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const message =
      error?.response?.data?.message || error?.message || "Something went wrong. Please try again.";

    if (status === 401) {
      localStorage.removeItem("vtu_token");
      // Let the app redirect via AuthContext / ProtectedRoute rather than
      // forcing a hard reload here.
    }

    return Promise.reject({ status, message, raw: error });
  }
);

export default api;
