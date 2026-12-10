"use client";

import { useState } from "react";
import type { AddProductModalProps } from "@/app/types/product_card_modals";
import { ModalLayout } from "@/app/modals/modal-layout";
import { ProductFields, parseProduct } from "@/app/components/forms/add-product-form";

export function AddProductModal({
  isPending,
  onClose,
  onSave,
}: AddProductModalProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("0");
  const [price, setPrice] = useState("");
  const save = () => {
    const payload = parseProduct(name, quantity, price);
    if (payload) onSave(payload);
  };
  return (
    <ModalLayout title="Novo item" onClose={onClose}>
      <ProductFields
        autoFocus
        name={name}
        quantity={quantity}
        price={price}
        onNameChange={setName}
        onQuantityChange={setQuantity}
        onPriceChange={setPrice}
      />
      <button
        className="w-full rounded-2xl bg-emerald-700 py-4 text-base font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={isPending}
        onClick={save}
        type="button"
      >
        {isPending ? "Adicionando..." : "Adicionar"}
      </button>
    </ModalLayout>
  );
}
