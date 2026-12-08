import { api } from "../api";
import type { Id } from "../types";
import type {
  CreateUserPayload,
  UpdateUserPayload,
  UserMutationResponse,
  UserResponse,
} from "../../types/api";

export const getUsersById = async (id: Id): Promise<UserResponse> => {
  const { data } = await api.get<UserResponse>(`/users/${id}`);
  return data;
};

export const createUser = async (
  payload: CreateUserPayload
): Promise<UserResponse> => {
  const { data } = await api.post<UserResponse>("/users", payload);
  return data;
};

export const updateUser = async (
  id: Id,
  payload: UpdateUserPayload
): Promise<UserMutationResponse> => {
  const { data } = await api.patch<UserMutationResponse>(
    `/users/${id}`,
    payload
  );
  return data;
};

export const deleteUser = async (id: Id): Promise<UserMutationResponse> => {
  const { data } = await api.delete<UserMutationResponse>(`/users/${id}`);
  return data;
};
