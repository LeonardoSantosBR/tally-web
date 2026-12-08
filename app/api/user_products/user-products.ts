import { api } from "../api";
import type { Id } from "../types";
import type {
  CreateUserProductPayload,
  UpdateUserProductPayload,
  UserProductResponse,
  UserProductsListResponse,
} from "../../types/api";

export const createUserProduct = async (
  payload: CreateUserProductPayload
): Promise<UserProductResponse> => {
  const { data } = await api.post<UserProductResponse>(
    "/user-products",
    payload
  );
  return data;
};

export const getUserProducts = async (
  page?: number,
  limit?: number
): Promise<UserProductsListResponse> => {
  const { data } = await api.get<UserProductsListResponse>("/user-products", {
    params: { page, limit },
  });
  return data;
};

export const getUserProductById = async (
  id: Id
): Promise<UserProductResponse> => {
  const { data } = await api.get<UserProductResponse>(`/user-products/${id}`);
  return data;
};

export const updateUserProduct = async (
  id: Id,
  payload: UpdateUserProductPayload
): Promise<UserProductResponse> => {
  const { data } = await api.patch<UserProductResponse>(
    `/user-products/${id}`,
    payload
  );
  return data;
};

export const deleteUserProduct = async (
  id: Id
): Promise<UserProductResponse> => {
  const { data } = await api.delete<UserProductResponse>(
    `/user-products/${id}`
  );
  return data;
};
