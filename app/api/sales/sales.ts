import { api } from "../api";
import type { CreateSalePayload, SaleResponse } from "../../types/api";

export const createSale = async (
  payload: CreateSalePayload
): Promise<boolean> => {
  const { data } = await api.post<boolean>("/sales", payload);
  return data;
};

export const getSales = async (): Promise<SaleResponse[]> => {
  const { data } = await api.get<SaleResponse[]>("/sales");
  return data;
};
