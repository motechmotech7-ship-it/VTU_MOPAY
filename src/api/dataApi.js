import api from "./axios";

export const dataApi = {
  getPlans: (network) => api.get("/data/plans", { params: network ? { network } : {} }),
  purchase: (payload) => api.post("/data/purchase", payload),
};
