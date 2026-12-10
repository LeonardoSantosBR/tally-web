"use client";

import { ModalLayout } from "@/app/modals/modal-layout";
import type { BulkAddProductModalProps } from "@/app/types/product_card_modals";

export function BulkAddProductModal({
  isPending,
  onClose,
  onQuantityChange,
  onSubmit,
  productName,
  quantity,
}: BulkAddProductModalProps) {
  return (
    <ModalLayout title="Adicionar em massa" onClose={isPending ? () => {} : onClose}>
      <p className="mb-3 text-sm text-slate-600">
        Quantas unidades de {productName}?
      </p>
      <input
        autoFocus
        className="mb-6 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
        inputMode="numeric"
        onChange={(event) => onQuantityChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") onSubmit();
        }}
        placeholder="Ex: 20"
        type="text"
        value={quantity}
      />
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
          className="flex-1 rounded-2xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isPending}
          onClick={onSubmit}
          type="button"
        >
          Adicionar
        </button>
      </div>
    </ModalLayout>
  );
}
