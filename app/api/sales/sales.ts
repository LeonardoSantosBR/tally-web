import { api, authConfig } from "../api";
import type { CreateSalePayload, SaleResponse } from "@/app/types";

export const createSale = async (
  payload: CreateSalePayload,
  accessToken?: string
): Promise<boolean> => {
  const { data } = await api.post<boolean>(
    "/sales",
    payload,
    authConfig(accessToken)
  );
  return data;
};

export const getSales = async (
  accessToken?: string
): Promise<SaleResponse[]> => {
  const { data } = await api.get<SaleResponse[]>(
    "/sales",
    authConfig(accessToken)
  );
  return data;
};
