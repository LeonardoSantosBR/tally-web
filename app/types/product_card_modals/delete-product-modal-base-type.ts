import type { ProductModalBaseProps } from "./product-modal-base-type";

export type DeleteProductModalProps = ProductModalBaseProps & {
  isPending: boolean;
  onDelete: () => void;
};
