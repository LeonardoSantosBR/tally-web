"use client";

import { createSale, getSales } from "@/app/api/sales";
import type { CreateSalePayload, SaleResponse } from "@/app/types/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const salesQueryKey = ["sales"] as const;

export function useGetSales() {
  return useQuery<SaleResponse[]>({
    queryKey: salesQueryKey,
    queryFn: getSales,
  });
}

export function useCreateSale() {
  const queryClient = useQueryClient();

  return useMutation<boolean, Error, CreateSalePayload>({
    mutationFn: createSale,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: salesQueryKey });
    },
  });
}
