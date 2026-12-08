import { cookies } from "next/headers";
import type { AuthTokenResponse } from "@/app/types/api";

export async function setAuthorization(request: Request) {
  const body = (await request.json()) as Partial<AuthTokenResponse>;

  if (!body.access_token || !body.refresh_token) 
    return Response.json({ message: "Tokens inválidos." }, { status: 400 });
    
  const cookieStore = await cookies();
  const secure = process.env.NODE_ENV === "production";

  cookieStore.set("access_token", body.access_token, {
    httpOnly: true,
    maxAge: 60 * 60,
    path: "/",
    sameSite: "lax",
    secure,
  });
  cookieStore.set("refresh_token", body.refresh_token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
    sameSite: "lax",
    secure,
  });

  return Response.json({ ok: true });
}

export async function deleteAuthorization() {
  const cookieStore = await cookies();
  cookieStore.delete("access_token");
  cookieStore.delete("refresh_token");
  return Response.json({ ok: true });
}
