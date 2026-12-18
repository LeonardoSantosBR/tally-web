"use client";

import {
  createUserProduct,
  deleteUserProduct,
  getUserProductById,
  getUserProducts,
  updateUserProduct,
} from "@/app/api/user_products";
import type { Id } from "@/app/api/types";
import type {
  CreateUserProductPayload,
  UpdateUserProductPayload,
  UserProductResponse,
  UserProductsListResponse,
} from "@/app/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const userProductsQueryKey = ["userProducts"] as const;

export function useGetUserProducts(
  page?: number,
  limit?: number,
  accessToken?: string,
) {
  return useQuery<UserProductsListResponse>({
    queryKey: [...userProductsQueryKey, { page, limit, accessToken }],
    queryFn: () => getUserProducts(page, limit, accessToken),
    enabled: Boolean(accessToken),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });
}

export function useGetUserProductById(id: Id, accessToken?: string) {
  return useQuery<UserProductResponse>({
    queryKey: [...userProductsQueryKey, id, accessToken],
    queryFn: () => getUserProductById(id, accessToken),
    enabled:
      Boolean(accessToken) && id !== "" && id !== undefined && id !== null,
  });
}

export function useCreateUserProduct(accessToken?: string) {
  const queryClient = useQueryClient();

  return useMutation<UserProductResponse, Error, CreateUserProductPayload>({
    mutationFn: (payload) => createUserProduct(payload, accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userProductsQueryKey });
    },
  });
}

export function useUpdateUserProduct(id: Id, accessToken?: string) {
  const queryClient = useQueryClient();

  return useMutation<
    UserProductResponse,
    Error,
    UpdateUserProductPayload,
    {
      snapshots: Array<
        [readonly unknown[], UserProductsListResponse | undefined]
      >;
    }
  >({
    mutationFn: (payload) => updateUserProduct(id, payload, accessToken),
    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: userProductsQueryKey });

      const snapshots = queryClient.getQueriesData<UserProductsListResponse>({
        queryKey: userProductsQueryKey,
      });

      queryClient.setQueriesData<UserProductsListResponse>(
        { queryKey: userProductsQueryKey },
        (currentData) => {
          if (!currentData) return currentData;

          return {
            ...currentData,
            data: currentData.data.map((product) =>
              product.id === id ? { ...product, ...payload } : product,
            ),
          };
        },
      );

      return { snapshots };
    },
    onError: (_error, _payload, context) => {
      context?.snapshots.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
    onSuccess: (updatedProduct) => {
      queryClient.setQueriesData<UserProductsListResponse>(
        { queryKey: userProductsQueryKey },
        (currentData) => {
          if (!currentData) return currentData;

          return {
            ...currentData,
            data: currentData.data.map((product) =>
              product.id === updatedProduct.id ? updatedProduct : product,
            ),
          };
        },
      );
      queryClient.setQueryData(
        [...userProductsQueryKey, id, accessToken],
        updatedProduct,
      );
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: [...userProductsQueryKey, id],
        refetchType: "none",
      });
    },
  });
}

export function useDeleteUserProduct(id: Id, accessToken?: string) {
  const queryClient = useQueryClient();

  return useMutation<UserProductResponse, Error, void>({
    mutationFn: () => deleteUserProduct(id, accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userProductsQueryKey });
      queryClient.removeQueries({ queryKey: [...userProductsQueryKey, id] });
    },
  });
}
