import { api, authConfig } from "../api";
import type { Id } from "../types";
import type {
  CreateUserProductPayload,
  UpdateUserProductPayload,
  UserProductResponse,
  UserProductsListResponse,
} from "../../types/api";

export const createUserProduct = async (
  payload: CreateUserProductPayload,
  accessToken?: string
): Promise<UserProductResponse> => {
  const { data } = await api.post<UserProductResponse>(
    "/user-products",
    payload,
    authConfig(accessToken)
  );
  return data;
};

export const getUserProducts = async (
  page?: number,
  limit?: number,
  accessToken?: string
): Promise<UserProductsListResponse> => {
  const { data } = await api.get<UserProductsListResponse>("/user-products", {
    params: { page, limit },
    ...authConfig(accessToken),
  });
  return data;
};

export const getUserProductById = async (
  id: Id,
  accessToken?: string
): Promise<UserProductResponse> => {
  const { data } = await api.get<UserProductResponse>(
    `/user-products/${id}`,
    authConfig(accessToken)
  );
  return data;
};

export const updateUserProduct = async (
  id: Id,
  payload: UpdateUserProductPayload,
  accessToken?: string
): Promise<UserProductResponse> => {
  const { data } = await api.patch<UserProductResponse>(
    `/user-products/${id}`,
    payload,
    authConfig(accessToken)
  );
  return data;
};

export const deleteUserProduct = async (
  id: Id,
  accessToken?: string
): Promise<UserProductResponse> => {
  const { data } = await api.delete<UserProductResponse>(
    `/user-products/${id}`,
    authConfig(accessToken)
  );
  return data;
};
