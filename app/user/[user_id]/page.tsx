import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import UserClient from "./user-client";

export const instant = false;

export default async function UserPage({
  params,
}: {
  params: Promise<{ user_id: string }>;
}) {
  const accessToken = (await cookies()).get("access_token")?.value;
  if (!accessToken) redirect("/");

  const { user_id: userId } = await params;
  return <UserClient accessToken={accessToken} userId={userId} />;
}
