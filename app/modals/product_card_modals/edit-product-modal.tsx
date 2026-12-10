"use client";

import { useState } from "react";
import type { EditProductModalProps } from "@/app/types/product_card_modals";
import { ModalLayout } from "@/app/modals/modal-layout";
import { ProductFields, parseProduct } from "@/app/components/forms/add-product-form";

export function EditProductModal({
  onClose,
  onSave,
  product,
}: EditProductModalProps) {
  const [name, setName] = useState(product.name);
  const [quantity, setQuantity] = useState(String(product.quantity));
  const [price, setPrice] = useState(String(product.price).replace(".", ","));
  return (
    <ModalLayout title="Editar produto" onClose={onClose}>
      <ProductFields
        name={name}
        quantity={quantity}
        price={price}
        onNameChange={setName}
        onQuantityChange={setQuantity}
        onPriceChange={setPrice}
      />
      <div className="flex gap-3">
        <button
          className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
          onClick={onClose}
          type="button"
        >
          Cancelar
        </button>
        <button
          className="flex-1 rounded-2xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800"
          onClick={() => {
            const payload = parseProduct(name, quantity, price);
            if (payload) onSave(payload);
          }}
          type="button"
        >
          Salvar
        </button>
      </div>
    </ModalLayout>
  );
}
