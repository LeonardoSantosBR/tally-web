"use client";

import { useState } from "react";
import type { CloseDayModalProps } from "@/app/types/modal-type";
import { ModalLayout } from "@/app/modals/modal-layout";

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function CloseDayModal({
  isPending,
  onClose,
  onConfirm,
  total,
  totalItems,
}: CloseDayModalProps) {
  const [coworkers, setCoworkers] = useState("");
  const canSubmit = coworkers.trim().length >= 2 && !isPending;
  return (
    <ModalLayout title="Fechar o caixa?" onClose={isPending ? () => {} : onClose}>
      <p className="text-base font-semibold text-emerald-600">
        Total do dia: {currency.format(total)}
      </p>
      <p className="mb-5 mt-1 text-sm text-slate-400">
        {totalItems} {totalItems === 1 ? "item vendido" : "itens vendidos"}
      </p>
      <label className="block">
        <span className="mb-1 block text-sm text-emerald-700">
          Responsáveis
        </span>
        <input
          autoFocus
          className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-600"
          disabled={isPending}
          onChange={(event) => setCoworkers(event.target.value)}
          placeholder="Ex: Marcelo e Ana"
          value={coworkers}
        />
      </label>
      <div className="mt-6 flex w-full gap-3">
        <button
          className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50 disabled:opacity-40"
          disabled={isPending}
          onClick={onClose}
          type="button"
        >
          Voltar
        </button>
        <button
          className="flex-1 rounded-2xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={!canSubmit}
          onClick={() => onConfirm(coworkers.trim())}
          type="button"
        >
          {isPending ? "Salvando..." : "Confirmar"}
        </button>
      </div>
    </ModalLayout>
  );
}
