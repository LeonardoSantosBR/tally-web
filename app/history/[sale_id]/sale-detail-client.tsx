"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FiArrowLeft, FiCalendar } from "react-icons/fi";
import { useGetSales } from "@/app/hooks/api/sales";
import type { SaleResponse } from "@/app/types";
import { currency } from "@/app/types";
import { watchTokenExpiration } from "@/app/api/auth/session/client";
import type { HomeClientProps } from "@/app/types/home-type";

interface SaleDetailClientProps extends HomeClientProps {
  saleId: string;
}

function saleDate(sale: SaleResponse) {
  const value = sale.closed_at || sale.date;
  return value ? new Date(value) : null;
}

function formatSaleDate(sale: SaleResponse) {
  const date = saleDate(sale);
  if (!date || Number.isNaN(date.getTime())) return "Data não informada";

  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "full",
    timeStyle: "short",
  }).format(date);
}

function numberValue(value: unknown) {
  return typeof value === "number" ? value : Number(value) || 0;
}

function stringValue(value: unknown) {
  return typeof value === "string" ? value : "";
}

export default function SaleDetailClient({
  accessToken,
  saleId,
}: SaleDetailClientProps) {
  const salesQuery = useGetSales(accessToken);
  const sale = salesQuery.data?.find((item) => item.id === saleId);

  useEffect(() => watchTokenExpiration(accessToken), [accessToken]);

  return (
    <main className="page-shell min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 sm:px-6">
        <header className="page-header sticky top-0 z-20 flex items-center justify-between px-1 py-4 sm:py-5">
          <div className="flex items-center gap-3">
            <Link
              aria-label="Voltar para o histórico"
              className="icon-button"
              href="/history"
              title="Voltar"
            >
              <FiArrowLeft size={21} aria-hidden="true" />
            </Link>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-600">
                Fechamento
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Detalhes da venda
              </h1>
            </div>
          </div>
          <FiCalendar className="text-emerald-700" size={25} aria-hidden="true" />
        </header>

        <section aria-live="polite" className="flex-1 py-4">
          {salesQuery.isLoading ? (
            <div className="flex min-h-48 items-center justify-center rounded-xl bg-white text-sm text-slate-500">
              Carregando fechamento...
            </div>
          ) : salesQuery.isError ? (
            <div className="flex min-h-48 flex-col items-center justify-center rounded-xl bg-white p-4 text-center">
              <p className="text-sm text-red-600">Não foi possível carregar os detalhes.</p>
              <button className="mt-3 underline" onClick={() => salesQuery.refetch()} type="button">
                Tentar novamente
              </button>
            </div>
          ) : !sale ? (
            <div className="flex min-h-48 flex-col items-center justify-center rounded-xl bg-white p-4 text-center">
              <p className="text-sm text-slate-600">Esse fechamento não foi encontrado.</p>
              <Link className="mt-3 text-sm font-semibold text-emerald-700 underline" href="/history">
                Voltar para o histórico
              </Link>
            </div>
          ) : (
            <>
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold capitalize text-slate-800">{formatSaleDate(sale)}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-emerald-50 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">Total</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-700">{currency.format(sale.total)}</p>
                  </div>
                  <div className="rounded-lg bg-slate-100 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">Itens</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums text-slate-800">{sale.total_items}</p>
                  </div>
                </div>
                {sale.coworkers ? (
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Colaboradores</p>
                    <p className="mt-1 text-sm text-slate-700">{sale.coworkers}</p>
                  </div>
                ) : null}
              </section>

              <section className="mt-4" aria-labelledby="products-title">
                <h2 className="mb-3 text-lg font-bold text-slate-900" id="products-title">Produtos vendidos</h2>
                <div className="space-y-3">
                  {sale.products.map((product, index) => {
                    const name = stringValue(product.name) || `Produto ${index + 1}`;
                    const price = numberValue(product.price);
                    const quantity = numberValue(product.quantity);
                    return (
                      <article className="product-card bg-white p-4" key={`${sale.id}-${index}`}>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-semibold text-slate-800">{name}</h3>
                            <p className="mt-1 text-sm text-slate-500">
                              {quantity} {quantity === 1 ? "unidade" : "unidades"} · {currency.format(price)} cada
                            </p>
                          </div>
                          <strong className="tabular-nums text-slate-900">{currency.format(price * quantity)}</strong>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
