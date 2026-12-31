import { apiClient } from "@/lib/api/axios";
import { User, AuthTokens } from "@/types/auth";

export interface LoginPayload {
  username: string; // email address
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  full_name?: string;
  phone_number?: string;
  invite_code?: string;
}

export const authService = {
  async login(payload: LoginPayload): Promise<{ user: User; tokens: AuthTokens }> {
    const response = await apiClient.post("/auth/login", {
      email: payload.username,
      password: payload.password,
    });
    const tokens: AuthTokens = {
      access_token: response.data.access_token,
      refresh_token: response.data.refresh_token,
      token_type: response.data.token_type || "bearer",
      expires_in: Number(response.data.expires_in ?? 7200),
    };
    const meResponse = await apiClient.get("/users/me", {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });
    return { user: meResponse.data, tokens };
  },

  async register(payload: RegisterPayload): Promise<User> {
    const response = await apiClient.post("/auth/register", {
      email: payload.email,
      password: payload.password,
      ...(payload.invite_code ? { invite_code: payload.invite_code } : {}),
    });
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await apiClient.get("/users/me");
    return response.data;
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post("/auth/logout");
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
      }
    }
  },
};
