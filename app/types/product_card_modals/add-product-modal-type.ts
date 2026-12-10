import type { CreateUserProductPayload } from "@/app/types";

export type AddProductModalProps = {
  isPending: boolean;
  onClose: () => void;
  onSave: (payload: CreateUserProductPayload) => void;
};
