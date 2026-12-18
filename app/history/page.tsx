import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import HistoryClient from "./history-client";

export const instant = false;

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string; month?: string }>;
}) {
  const accessToken = (await cookies()).get("access_token")?.value;
  if (!accessToken) redirect("/");

  const filters = await searchParams;

  return (
    <HistoryClient
      accessToken={accessToken}
      initialMonth={filters.month ?? ""}
      initialYear={filters.year ?? ""}
    />
  );
}
