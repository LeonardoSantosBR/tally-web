import axios from "axios";
import { redirectToLogin } from "./auth/session/client";

const apiUrl = process.env.NEXT_PUBLIC_TALLY_API_URL

if (!apiUrl) throw new Error("TALLY_API_URL não foi definida. Crie um arquivo .env na raiz do projeto.");

export const api = axios.create({
  baseURL: apiUrl.replace(/\/+$/, ""),
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const requestUrl = error.config?.url as string | undefined;
    const isAuthRequest = requestUrl?.includes("/auth/");
    if (error.response?.status === 401 && !isAuthRequest) await redirectToLogin();
    return Promise.reject(error);
  }
);

export function authConfig(accessToken?: string) {
  return accessToken
    ? { headers: { Authorization: `Bearer ${accessToken}` } }
    : undefined;
}
