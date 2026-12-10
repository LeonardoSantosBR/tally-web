import type {
  CreateUserProductPayload,
  UserProductResponse,
} from "@/app/types";

export type EditProductModalProps = {
  onClose: () => void;
  onSave: (payload: CreateUserProductPayload) => void;
  product: UserProductResponse;
};
