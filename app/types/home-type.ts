import type { ReactNode } from "react";
import type {
  CreateUserProductPayload,
  UserProductResponse,
} from "@/app/types";

export type HomeClientProps = {
  accessToken: string;
};

export type ProductCardProps = {
  accessToken: string;
  product: UserProductResponse;
};

export type DialogProps = {
  children: ReactNode;
  onClose: () => void;
  title: string;
};

export type EditProductModalProps = {
  onClose: () => void;
  onSave: (payload: CreateUserProductPayload) => void;
  product: UserProductResponse;
};

export type AddProductModalProps = {
  isPending: boolean;
  onClose: () => void;
  onSave: (payload: CreateUserProductPayload) => void;
};

export type CloseDayModalProps = {
  isPending: boolean;
  onClose: () => void;
  onConfirm: (coworkers: string) => void;
  total: number;
  totalItems: number;
};
