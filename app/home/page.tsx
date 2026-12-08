import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import HomeClient from "./home-client";

export const instant = false;

export default async function HomePage() {
  const accessToken = (await cookies()).get("access_token")?.value;
  if (!accessToken) redirect("/");

  return <HomeClient accessToken={accessToken} />;
}
