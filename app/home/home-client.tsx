"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
import { FiLogOut, FiPlus } from "react-icons/fi";
import { RiFileHistoryLine } from "react-icons/ri";
import { watchTokenExpiration } from "@/app/api/auth/session/client";
import { useGetUsersById } from "@/app/hooks/api/users";
import Avatar from "@mui/material/Avatar";
import { updateUserProduct } from "@/app/api/user_products";
import { useQueryClient } from "@tanstack/react-query";

function getUserIdFromToken(accessToken: string) {
  try {
    const [, encodedPayload] = accessToken.split(".");
    if (!encodedPayload) return "";

    const normalizedPayload = encodedPayload
      .replace(/-/g, "+")
      .replace(/_/g, "/");
    const padding = "=".repeat((4 - (normalizedPayload.length % 4)) % 4);
    const payload = JSON.parse(atob(normalizedPayload + padding)) as {
      sub?: unknown;
    };

    return typeof payload.sub === "string" || typeof payload.sub === "number"
      ? String(payload.sub)
      : "";
  } catch {
    return "";
  }
}

export default function HomeClient({ accessToken }: HomeClientProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [addVisible, setAddVisible] = useState(false);
  const [closeVisible, setCloseVisible] = useState(false);
  const productsQuery = useGetUserProducts(undefined, undefined, accessToken);
  const userQuery = useGetUsersById(
    getUserIdFromToken(accessToken),
    accessToken,
  );
  const createProduct = useCreateUserProduct(accessToken);
  const createSale = useCreateSale(accessToken);
  useEffect(() => watchTokenExpiration(accessToken), [accessToken]);
  const products: UserProductResponse[] = productsQuery.data?.data ?? [];
  const total = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );
  const totalItems = products.reduce(
    (sum, product) => sum + product.quantity,
    0,
  );
  const saveProduct = (payload: CreateUserProductPayload) =>
    createProduct.mutate(payload, {
      onSuccess: () => setAddVisible(false),
    });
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

    createSale.mutate(payload, {
      onSuccess: async () => {
        await Promise.all(
          products.map((product) =>
            updateUserProduct(product.id, { quantity: 0 }, accessToken),
          ),
        );
        await queryClient.invalidateQueries({ queryKey: ["userProducts"] });
        setCloseVisible(false);
      },
    });
  };

  return (
    <main className="page-shell min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 sm:px-6">
        <header className="page-header sticky top-0 z-20 flex items-start justify-between px-1 py-4 sm:py-5">
          <div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-slate-600">
              Total do dia
            </p>
            <h1 className="mt-0.5 text-4xl font-bold tracking-tight text-emerald-700 tabular-nums">
              {currency.format(total)}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
              <span className="tabular-nums">
                {totalItems} {totalItems === 1 ? "item" : "itens"}
              </span>
              <span aria-hidden="true">·</span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                Em aberto
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold text-slate-700">
            <span className="hidden min-[569px]:inline">Olá,</span>
            {userQuery.data ? (
              <Link
                className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-emerald-700"
                href={`/user/${getUserIdFromToken(accessToken)}`}
              >
                <span className="hidden min-[569px]:inline">{userQuery.data.name}</span>
                <Avatar
                  alt={userQuery.data.name}
                  src={userQuery.data.avatar_path ?? undefined}
                  sx={{ width: 32, height: 32 }}
                />
              </Link>
            ) : null}
            <Link
              aria-label="Histórico de vendas"
              className="icon-button"
              href="/history"
              title="Histórico de vendas"
            >
              <RiFileHistoryLine size={22} aria-hidden="true" />
            </Link>
            <button
              aria-label="Sair da conta"
              className="icon-button"
              onClick={async () => {
                await fetch("/api/auth/session", { method: "DELETE" });
                router.replace("/");
                router.refresh();
              }}
              title="Sair"
              type="button"
            >
              <FiLogOut size={21} aria-hidden="true" />
            </button>
          </div>
        </header>
        <button
          className="action-button mb-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-emerald-800"
          onClick={() => setAddVisible(true)}
          type="button"
        >
          <FiPlus size={20} aria-hidden="true" />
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
            <div className="flex min-h-64 items-center justify-center rounded-xl bg-white text-sm text-slate-500">
              Carregando produtos...
            </div>
          ) : productsQuery.isError ? (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl bg-white">
              <p className="text-sm text-red-600">
                Não foi possível carregar os produtos.
              </p>
              <button
                className="mt-3 underline"
                onClick={() => productsQuery.refetch()}
                type="button"
              >
                Tentar novamente
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="flex min-h-64 items-center justify-center rounded-xl bg-white/70 text-sm text-slate-500">
              Adicione seu primeiro item para começar a contar as vendas.
            </div>
          ) : (
            <div className="h-full space-y-3 overflow-y-auto py-1 pr-1">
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
        <div className="footer-action rounded-md sticky bottom-0 z-10 -mx-4 mt-4 bg-slate-100 px-4 py-4 sm:-mx-6 sm:px-6">
          <button
            className="action-button w-full rounded-xl bg-gray-900 py-3.5 font-semibold text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={products.length === 0}
            onClick={() => setCloseVisible(true)}
            type="button"
          >
            Fechar dia
          </button>
        </div>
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
