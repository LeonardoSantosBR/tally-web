"use client";

import { createSale, getSales } from "@/app/api/sales";
import type { CreateSalePayload, SaleResponse } from "@/app/types/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const salesQueryKey = ["sales"] as const;

export function useGetSales(accessToken?: string) {
  return useQuery<SaleResponse[]>({
    queryKey: [...salesQueryKey, accessToken],
    queryFn: () => getSales(accessToken),
    enabled: Boolean(accessToken),
  });
}

export function useCreateSale(accessToken?: string) {
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, CreateSalePayload>({
    mutationFn: (payload) => createSale(payload, accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: salesQueryKey });
    },
  });
}
