"use client";

import { useState } from "react";
import type {
  AddProductModalProps,
  EditProductModalProps,
} from "@/app/types/home-type";
import { Dialog } from "@/app/modals/dialog";

function ProductFields({
  name,
  quantity,
  price,
  onNameChange,
  onQuantityChange,
  onPriceChange,
  autoFocus = false,
}: {
  name: string;
  quantity: string;
  price: string;
  onNameChange: (value: string) => void;
  onQuantityChange: (value: string) => void;
  onPriceChange: (value: string) => void;
  autoFocus?: boolean;
}) {
  return (
    <>
      <label className="mb-4 block">
        <span className="mb-1 block text-sm text-emerald-700">Nome</span>
        <input
          autoFocus={autoFocus}
          className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Ex: Halls"
          type="text"
          value={name}
        />
      </label>
      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm text-emerald-700">
            Quantidade
          </span>
          <input
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
            inputMode="numeric"
            onChange={(event) => onQuantityChange(event.target.value)}
            type="text"
            value={quantity}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-emerald-700">
            Preço unitário
          </span>
          <input
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
            inputMode="decimal"
            onChange={(event) => onPriceChange(event.target.value)}
            type="text"
            value={price}
          />
        </label>
      </div>
    </>
  );
}

function parseProduct(name: string, quantity: string, price: string) {
  const parsedQuantity = Number.parseInt(quantity, 10);
  const parsedPrice = Number.parseFloat(price.replace(",", "."));
  if (
    !name.trim() ||
    Number.isNaN(parsedQuantity) ||
    parsedQuantity < 0 ||
    Number.isNaN(parsedPrice) ||
    parsedPrice <= 0
  )
    return null;
  return { name: name.trim(), quantity: parsedQuantity, price: parsedPrice };
}

export function EditProductModal({
  onClose,
  onSave,
  product,
}: EditProductModalProps) {
  const [name, setName] = useState(product.name);
  const [quantity, setQuantity] = useState(String(product.quantity));
  const [price, setPrice] = useState(String(product.price).replace(".", ","));
  return (
    <Dialog title="Editar produto" onClose={onClose}>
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
    </Dialog>
  );
}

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
    <Dialog title="Novo item" onClose={onClose}>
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
    </Dialog>
  );
}
