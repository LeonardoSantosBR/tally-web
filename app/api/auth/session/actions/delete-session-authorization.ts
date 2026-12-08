import { cookies } from "next/headers";

export async function deleteSessionAuthorization() {
  const cookieStore = await cookies();
  cookieStore.delete("access_token");
  cookieStore.delete("refresh_token");
  return Response.json({ ok: true });
}
