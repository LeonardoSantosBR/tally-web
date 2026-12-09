"use client";

import { useState } from "react";
import {
  useDeleteUserProduct,
  useUpdateUserProduct,
} from "@/app/hooks/api/user_products";
import type { ProductCardProps } from "@/app/types/home-type";
import { EditProductModal } from "@/app/modals/product-modals";
import { currency } from "@/app/types";
import {
  productCardDeleteIcon,
  productCardEditIcon,
} from "@/app/constants/icons";
import { FaPlus } from "react-icons/fa";
import { FiMinus } from "react-icons/fi";
import { HiOutlineSquaresPlus } from "react-icons/hi2";
import { HiPencil } from "react-icons/hi2";
import { MdDelete } from "react-icons/md";
import { FaMinusCircle } from "react-icons/fa";
import { FaPlusCircle } from "react-icons/fa";

export function ProductCard({ accessToken, product }: ProductCardProps) {
  const updateProduct = useUpdateUserProduct(product.id, accessToken);
  const deleteProduct = useDeleteUserProduct(product.id, accessToken);
  const [editVisible, setEditVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [bulkVisible, setBulkVisible] = useState(false);
  const [bulkQuantity, setBulkQuantity] = useState("");

  const isPending = updateProduct.isPending || deleteProduct.isPending;

  const changeQuantity = (amount: number) => {
    const quantity = Math.max(0, product.quantity + amount);
    if (quantity !== product.quantity) updateProduct.mutate({ quantity });
  };

  const addMany = () => {
    const amount = Number.parseInt(bulkQuantity, 10);
    if (Number.isNaN(amount) || amount <= 0) return;
    updateProduct.mutate({ quantity: product.quantity + amount });
    setBulkQuantity("");
    setBulkVisible(false);
  };

  return (
    <>
      <article className="mb-2 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            aria-label={`Remover ${product.name}`}
            disabled={isPending}
            onClick={() => setDeleteVisible(true)}
            type="button"
          >
            <MdDelete size={productCardDeleteIcon} className="text-base" aria-hidden="true" color="red"/>
          </button>
          <button
            aria-label={`Editar ${product.name}`}
            disabled={isPending}
            onClick={() => setEditVisible(true)}
            type="button"
          >
            <HiPencil size={productCardEditIcon} className="text-base" aria-hidden="true" color="purple"/>
          </button>
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-slate-800">
              {product.name}
            </h2>
            <p className="text-sm text-slate-400">
              {currency.format(product.price)} cada
            </p>
          </div>
        </div>
        <div className="ml-4 text-right">
          <p className="font-semibold text-slate-800 underline decoration-sky-500">
            {currency.format(product.price * product.quantity)}
          </p>
          <div className="mt-1 flex items-center justify-end gap-3">
            <button
              aria-label={`Diminuir quantidade de ${product.name}`}
              disabled={isPending || product.quantity === 0}
              onClick={() => changeQuantity(-1)}
              type="button"
            >
              <FaMinusCircle  size={19} className="text-base" aria-hidden="true" color="gray"/>
            </button>
            <span>{product.quantity}</span>
            <button
              aria-label={`Aumentar quantidade de ${product.name}`}
              disabled={isPending}
              onClick={() => changeQuantity(1)}
              type="button"
            >
              <FaPlusCircle size={19} aria-hidden="true" color="gray"/>
            </button>
            <button
              aria-label={`Adicionar várias unidades de ${product.name}`}
              className="inline-flex items-center gap-1"
              disabled={isPending}
              onClick={() => setBulkVisible(true)}
              type="button"
            >
              <HiOutlineSquaresPlus
                size={25}
                className="text-base"
                aria-hidden="true" 
                color="green"
              />
            </button>
          </div>
        </div>
      </article>
      {editVisible && (
        <EditProductModal
          onClose={() => setEditVisible(false)}
          onSave={(payload) =>
            updateProduct.mutate(payload, {
              onSuccess: () => setEditVisible(false),
            })
          }
          product={product}
        />
      )}
      {deleteVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6">
          <div className="w-full max-w-md rounded-3xl bg-white p-6">
            <h2 className="mb-3 text-xl font-bold">Remover produto?</h2>
            <p className="mb-6 text-sm text-slate-400">
              {product.name} será removido da lista.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteVisible(false)} type="button">
                Cancelar
              </button>
              <button
                disabled={deleteProduct.isPending}
                onClick={() =>
                  deleteProduct.mutate(undefined, {
                    onSuccess: () => setDeleteVisible(false),
                  })
                }
                type="button"
              >
                {deleteProduct.isPending ? "Removendo..." : "Remover"}
              </button>
            </div>
          </div>
        </div>
      )}
      {bulkVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6">
          <div className="w-full max-w-md rounded-3xl bg-white p-6">
            <h2 className="mb-3 text-xl font-bold">Adicionar em massa</h2>
            <p className="mb-3 text-sm text-slate-400">
              Quantas unidades de {product.name}?
            </p>
            <input
              autoFocus
              onChange={(event) => setBulkQuantity(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") addMany();
              }}
              placeholder="Ex: 20"
              type="text"
              value={bulkQuantity}
            />
            <div className="flex gap-3">
              <button onClick={() => setBulkVisible(false)} type="button">
                Cancelar
              </button>
              <button disabled={isPending} onClick={addMany} type="button">
                Adicionar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
