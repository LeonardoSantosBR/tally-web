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
} from "@/app/types/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const userProductsQueryKey = ["userProducts"] as const;

export function useGetUserProducts(
  page?: number,
  limit?: number,
  accessToken?: string
) {
  return useQuery<UserProductsListResponse>({
    queryKey: [...userProductsQueryKey, { page, limit, accessToken }],
    queryFn: () => getUserProducts(page, limit, accessToken),
    enabled: Boolean(accessToken),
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

  return useMutation<UserProductResponse, Error, UpdateUserProductPayload>({
    mutationFn: (payload) => updateUserProduct(id, payload, accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userProductsQueryKey });
      queryClient.invalidateQueries({
        queryKey: [...userProductsQueryKey, id],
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
