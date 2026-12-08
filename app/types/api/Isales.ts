export interface SaleResponse {
  id: string;
  user_id: string;
  date?: string;
  coworkers: string;
  products: Record<string, unknown>[];
  total: number;
  total_items: number;
  closed_at: string;
}

export interface CreateSalePayload {
  date?: string;
  coworkers: string;
  products: Record<string, unknown>[];
  total: number;
  total_items: number;
}
