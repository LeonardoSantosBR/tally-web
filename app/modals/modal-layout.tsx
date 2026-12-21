"use client";

import type { ModalLayoutProps } from "@/app/types/modal-type";

export function ModalLayout({ children, onClose, title }: ModalLayoutProps) {
  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex h-dvh items-center justify-center overflow-y-auto bg-black/40 px-6"
      role="dialog"
    >
      <button
        aria-label="Fechar modal"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />
      <div className="relative z-10 flex w-full max-w-md flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <h2 className="mb-3 text-xl font-bold text-slate-800">{title}</h2>
        {children}
      </div>
    </div>
  );
}
