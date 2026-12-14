"use client";

import {
  createUser,
  deleteUser,
  getUsersById,
  updateUser,
} from "@/app/api/users";
import type { Id } from "@/app/api/types";
import type {
  CreateUserPayload,
  UpdateUserPayload,
  UserMutationResponse,
  UserResponse,
} from "@/app/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const usersQueryKey = ["users"] as const;

export function useGetUsersById(id: Id, accessToken?: string) {
  return useQuery<UserResponse>({
    queryKey: [...usersQueryKey, id, accessToken],
    queryFn: () => getUsersById(id, accessToken),
    enabled:
      Boolean(accessToken) && id !== "" && id !== undefined && id !== null,
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation<UserResponse, Error, CreateUserPayload>({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: usersQueryKey });
    },
  });
}

export function useUpdateUser(id: Id, accessToken?: string) {
  const queryClient = useQueryClient();

  return useMutation<UserMutationResponse, Error, UpdateUserPayload>({
    mutationFn: (payload) => updateUser(id, payload, accessToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: usersQueryKey });
      queryClient.invalidateQueries({ queryKey: [...usersQueryKey, id] });
    },
  });
}

export function useDeleteUser(id: Id) {
  const queryClient = useQueryClient();

  return useMutation<UserMutationResponse, Error, void>({
    mutationFn: () => deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: usersQueryKey });
      queryClient.removeQueries({ queryKey: [...usersQueryKey, id] });
    },
  });
}
