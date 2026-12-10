import type { ReactNode } from "react";

export type DialogProps = {
  children: ReactNode;
  onClose: () => void;
  title: string;
};

export type CloseDayModalProps = {
  isPending: boolean;
  onClose: () => void;
  onConfirm: (coworkers: string) => void;
  total: number;
  totalItems: number;
};
