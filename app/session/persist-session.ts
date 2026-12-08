import type { AuthTokenResponse } from "@/app/types/api";

export async function persistSession(tokens: AuthTokenResponse) {
  const response = await fetch("/api/auth/session", {
    body: JSON.stringify(tokens),
    headers: { "Content-Type": "application/json" },
    method: "POST",
  });
  if (!response.ok) throw new Error("Não foi possível salvar a sessão.");
}
