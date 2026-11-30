import api from "./api";
import type { ApiResponse, LoginRequest, LoginResponse } from "../types";

export const AuthService = {
  login: async (loginRequest: LoginRequest) => {
    const res = await api.post<ApiResponse<LoginResponse>>("/auth/login", loginRequest);
    return res.data;
  },
};
