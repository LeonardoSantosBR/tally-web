import type { ProductModalBaseProps } from "./product-modal-base-type";

export type BulkAddProductModalProps = ProductModalBaseProps & {
  isPending: boolean;
  quantity: string;
  onQuantityChange: (quantity: string) => void;
  onSubmit: () => void;
};
