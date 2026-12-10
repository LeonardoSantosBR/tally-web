"use client";

import { useState } from "react";
import {
  useDeleteUserProduct,
  useUpdateUserProduct,
} from "@/app/hooks/api/user_products";
import type { ProductCardProps } from "@/app/types/home-type";
import { EditProductModal } from "@/app/modals/product_card_modals";
import {
  BulkAddProductModal,
  DeleteProductModal,
} from "@/app/modals/product_card_modals";
import { currency } from "@/app/types";
import { FiEdit2, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { RiMenuAddLine } from "react-icons/ri";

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
      <article
        className={`product-card flex items-center justify-between bg-white p-3 sm:p-4 ${product.quantity === 0 ? "opacity-65" : ""}`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-1">
          <button
            aria-label={`Remover ${product.name}`}
            className="icon-button danger shrink-0"
            disabled={isPending}
            onClick={() => setDeleteVisible(true)}
            type="button"
          >
            <FiTrash2 size={20} aria-hidden="true" />
          </button>
          <button
            aria-label={`Editar ${product.name}`}
            className="icon-button shrink-0"
            disabled={isPending}
            onClick={() => setEditVisible(true)}
            type="button"
          >
            <FiEdit2 size={20} aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-slate-800">
              {product.name}
            </h2>
            <p className="text-sm text-slate-600">
              {currency.format(product.price)} cada
            </p>
          </div>
        </div>
        <div className="ml-3 w-[10.5rem] shrink-0 text-right sm:w-[11rem]">
          <p className="font-semibold text-slate-800 tabular-nums">
            {currency.format(product.price * product.quantity)}
          </p>
          <div className="mt-1 flex items-center justify-end gap-0.5">
            <button
              aria-label={`Diminuir quantidade de ${product.name}`}
              className="icon-button"
              disabled={isPending || product.quantity === 0}
              onClick={() => changeQuantity(-1)}
              type="button"
            >
              <FiMinus size={19} aria-hidden="true" />
            </button>
            <span className="quantity-value">{product.quantity}</span>
            <button
              aria-label={`Aumentar quantidade de ${product.name}`}
              className="icon-button"
              disabled={isPending}
              onClick={() => changeQuantity(1)}
              type="button"
            >
              <FiPlus size={19} aria-hidden="true" />
            </button>
            <button
              aria-label={`Adicionar várias unidades de ${product.name}`}
              className="icon-button"
              disabled={isPending}
              onClick={() => setBulkVisible(true)}
              title="Adicionar várias unidades"
              type="button"
            >
              <RiMenuAddLine size={20} aria-hidden="true" />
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
        <DeleteProductModal
          isPending={deleteProduct.isPending}
          onClose={() => setDeleteVisible(false)}
          onDelete={() =>
            deleteProduct.mutate(undefined, {
              onSuccess: () => setDeleteVisible(false),
            })
          }
          productName={product.name}
        />
      )}
      {bulkVisible && (
        <BulkAddProductModal
          isPending={isPending}
          onClose={() => setBulkVisible(false)}
          onQuantityChange={setBulkQuantity}
          onSubmit={addMany}
          productName={product.name}
          quantity={bulkQuantity}
        />
      )}
    </>
  );
}
