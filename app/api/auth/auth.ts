import { api } from "../api";
import type {
  AuthTokenResponse,
  RefreshTokenPayload,
  SignInPayload,
} from "../../types/api";

export const signIn = async (
  payload: SignInPayload,
): Promise<AuthTokenResponse> => {
  const { data } = await api.post<AuthTokenResponse>("/auth/signin", payload);
  return data;
};

export const refreshAuthToken = async (
  payload: RefreshTokenPayload,
): Promise<AuthTokenResponse> => {
  const { data } = await api.post<AuthTokenResponse>("/auth/refresh", payload);
  return data;
};
