import api from "./axios";

export const walletApi = {
  getWallet: () => api.get("/wallet"),
  fundWallet: (payload) => api.post("/wallet/fund", payload),
  getWalletTransactions: (params) => api.get("/wallet/transactions", { params }),
};
