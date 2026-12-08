import axios from "axios";

const apiUrl = process.env.NEXT_PUBLIC_TALLY_API_URL

if (!apiUrl) {
  throw new Error(
    "TALLY_API_URL não foi definida. Crie um arquivo .env na raiz do projeto."
  );
}

export const api = axios.create({
  baseURL: apiUrl.replace(/\/+$/, ""),
});

export function authConfig(accessToken?: string) {
  return accessToken
    ? { headers: { Authorization: `Bearer ${accessToken}` } }
    : undefined;
}
