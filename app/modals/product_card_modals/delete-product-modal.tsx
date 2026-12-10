"use client";

import { ModalLayout } from "@/app/modals/modal-layout";
import type { DeleteProductModalProps } from "@/app/types/product_card_modals";

export function DeleteProductModal({
  isPending,
  onClose,
  onDelete,
  productName,
}: DeleteProductModalProps) {
  return (
    <ModalLayout title="Remover produto?" onClose={isPending ? () => {} : onClose}>
      <p className="mb-6 text-sm text-slate-600">
        {productName} será removido da lista.
      </p>
      <div className="flex gap-3">
        <button
          className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
          disabled={isPending}
          onClick={onClose}
          type="button"
        >
          Cancelar
        </button>
        <button
          className="flex-1 rounded-2xl bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isPending}
          onClick={onDelete}
          type="button"
        >
          {isPending ? "Removendo..." : "Remover"}
        </button>
      </div>
    </ModalLayout>
  );
}
