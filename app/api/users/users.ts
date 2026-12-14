import { api, authConfig } from "../api";
import type { Id } from "../types";
import type {
  CreateUserPayload,
  UpdateUserPayload,
  UserMutationResponse,
  UserResponse,
} from "@/app/types";

export const getUsersById = async (
  id: Id,
  accessToken?: string
): Promise<UserResponse> => {
  const { data } = await api.get<UserResponse>(
    `/users/${id}`,
    authConfig(accessToken)
  );
  return data;
};

export const createUser = async (
  payload: CreateUserPayload
): Promise<UserResponse> => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("email", payload.email);
  formData.append("business_description", payload.business_description);
  formData.append("password", payload.password);
  if (payload.avatar) formData.append("avatar", payload.avatar);

  const { data } = await api.post<UserResponse>("/users", formData);
  return data;
};

export const updateUser = async (
  id: Id,
  payload: UpdateUserPayload,
  accessToken?: string
): Promise<UserMutationResponse> => {
  const formData = new FormData();
  if (payload.name !== undefined) formData.append("name", payload.name);
  if (payload.business_description !== undefined) {
    formData.append("business_description", payload.business_description);
  }
  if (payload.avatar) formData.append("avatar", payload.avatar);

  const { data } = await api.patch<UserMutationResponse>(
    `/users/${id}`,
    formData,
    authConfig(accessToken)
  );
  return data;
};

export const deleteUser = async (id: Id): Promise<UserMutationResponse> => {
  const { data } = await api.delete<UserMutationResponse>(`/users/${id}`);
  return data;
};
