import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import SaleDetailClient from "./sale-detail-client";

export const instant = false;

export default async function SaleDetailPage({
  params,
}: {
  params: Promise<{ sale_id: string }>;
}) {
  const accessToken = (await cookies()).get("access_token")?.value;
  if (!accessToken) redirect("/");

  const { sale_id: saleId } = await params;
  return <SaleDetailClient accessToken={accessToken} saleId={saleId} />;
}
