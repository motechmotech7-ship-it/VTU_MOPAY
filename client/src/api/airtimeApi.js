import api from "./axios";

export const airtimeApi = {
  purchase: (payload) => api.post("/airtime/purchase", payload),
};
