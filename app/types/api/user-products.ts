export interface UserProductResponse {
  id: string;
  user_id: string;
  name: string;
  price: number;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface UserProductsMeta {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
}

export interface UserProductsListResponse {
  data: UserProductResponse[];
  meta: UserProductsMeta;
}

export interface CreateUserProductPayload {
  name: string;
  price: number;
  quantity?: number;
}

export type UpdateUserProductPayload = Partial<CreateUserProductPayload>;
