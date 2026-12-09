"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCreateSale } from "@/app/hooks/api/sales";
import {
  useCreateUserProduct,
  useGetUserProducts,
} from "@/app/hooks/api/user_products";
import {
  currency,
  type CreateSalePayload,
  type CreateUserProductPayload,
  type UserProductResponse,
} from "@/app/types";
import type { HomeClientProps } from "@/app/types/home-type";
import { AddProductModal, CloseDayModal } from "@/app/modals";
import { ProductCard } from "../components";
import { FaPlus } from "react-icons/fa";
import { IoLogOut } from "react-icons/io5";
import { watchTokenExpiration } from "@/app/api/auth/session/client";

export default function HomeClient({ accessToken }: HomeClientProps) {
  const router = useRouter();
  const [addVisible, setAddVisible] = useState(false);
  const [closeVisible, setCloseVisible] = useState(false);
  const productsQuery = useGetUserProducts(undefined, undefined, accessToken);
  const createProduct = useCreateUserProduct(accessToken);
  const createSale = useCreateSale(accessToken);

  useEffect(() => watchTokenExpiration(accessToken), [accessToken]);

  const products: UserProductResponse[] = productsQuery.data?.data ?? [];

  const total = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  const totalItems = products.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const dateLabel = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  const saveProduct = (payload: CreateUserProductPayload) =>
    createProduct.mutate(payload, { onSuccess: () => setAddVisible(false) });

  const closeDay = (coworkers: string) => {
    const payload: CreateSalePayload = {
      coworkers,
      products: products.map(({ name, price, quantity }) => ({
        name,
        price,
        quantity,
      })),
      total,
      total_items: totalItems,
    };
    createSale.mutate(payload, { onSuccess: () => setCloseVisible(false) });
  };

  return (
    <main className="h-screen overflow-hidden bg-slate-100 text-slate-900">
      <div className="mx-auto flex h-full w-full max-w-3xl flex-col px-4 py-6">
        <header className="flex items-start justify-between px-5 py-4">
          <div>
            <p className="text-xl text-slate-400">{dateLabel}</p>
            <h1 className="mt-1 text-3xl font-bold text-emerald-700">
              {currency.format(total)}
            </h1>
            <p className="mt-1 text-base text-slate-400">
              {totalItems} {totalItems === 1 ? "item" : "itens"} · dia em aberto
            </p>
          </div>
          <button
            aria-label="Sair da conta"
            onClick={async () => {
              await fetch("/api/auth/session", { method: "DELETE" });
              router.replace("/");
              router.refresh();
            }}
            title="Sair"
            type="button"
          >
            <IoLogOut size={28} className="text-base" aria-hidden="true" color="#5c5b5a" />
          </button>
        </header>
        <button
          className="mb-4 inline-flex items-center justify-center gap-1 rounded-2xl bg-emerald-700 py-4 text-base font-semibold text-white"
          onClick={() => setAddVisible(true)}
          type="button"
        >
          <FaPlus size={20} className="text-base" aria-hidden="true" />
          <span>Novo item</span>
        </button>
        {addVisible && (
          <AddProductModal
            isPending={createProduct.isPending}
            onClose={() => setAddVisible(false)}
            onSave={saveProduct}
          />
        )}
        <section aria-live="polite" className="min-h-0 flex-1 overflow-hidden">
          {productsQuery.isLoading ? (
            <div className="flex min-h-64 items-center justify-center rounded-3xl bg-white text-sm text-slate-400">
              Carregando produtos...
            </div>
          ) : productsQuery.isError ? (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl bg-white">
              <p className="text-sm text-red-600">
                Não foi possível carregar os produtos.
              </p>
              <button onClick={() => productsQuery.refetch()} type="button">
                Tentar novamente
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="flex min-h-64 items-center justify-center rounded-3xl bg-white/70 text-sm text-slate-400">
              Adicione seu primeiro item para começar a contar as vendas.
            </div>
          ) : (
            <div className="h-full space-y-2 overflow-y-auto pr-1">
              {products.map((product) => (
                <ProductCard
                  accessToken={accessToken}
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          )}
        </section>
        <button
          className="mt-4 rounded-2xl bg-black py-4 font-semibold text-white disabled:opacity-40"
          disabled={products.length === 0}
          onClick={() => setCloseVisible(true)}
          type="button"
        >
          Fechar dia
        </button>
        {closeVisible && (
          <CloseDayModal
            isPending={createSale.isPending}
            onClose={() => setCloseVisible(false)}
            onConfirm={closeDay}
            total={total}
            totalItems={totalItems}
          />
        )}
      </div>
    </main>
  );
}
