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

export function useGetUserProducts(page?: number, limit?: number) {
  return useQuery<UserProductsListResponse>({
    queryKey: [...userProductsQueryKey, { page, limit }],
    queryFn: () => getUserProducts(page, limit),
  });
}

export function useGetUserProductById(id: Id) {
  return useQuery<UserProductResponse>({
    queryKey: [...userProductsQueryKey, id],
    queryFn: () => getUserProductById(id),
    enabled: id !== "" && id !== undefined && id !== null,
  });
}

export function useCreateUserProduct() {
  const queryClient = useQueryClient();

  return useMutation<UserProductResponse, Error, CreateUserProductPayload>({
    mutationFn: createUserProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userProductsQueryKey });
    },
  });
}

export function useUpdateUserProduct(id: Id) {
  const queryClient = useQueryClient();

  return useMutation<UserProductResponse, Error, UpdateUserProductPayload>({
    mutationFn: (payload) => updateUserProduct(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userProductsQueryKey });
      queryClient.invalidateQueries({
        queryKey: [...userProductsQueryKey, id],
      });
    },
  });
}

export function useDeleteUserProduct(id: Id) {
  const queryClient = useQueryClient();

  return useMutation<UserProductResponse, Error, void>({
    mutationFn: () => deleteUserProduct(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userProductsQueryKey });
      queryClient.removeQueries({ queryKey: [...userProductsQueryKey, id] });
    },
  });
}
