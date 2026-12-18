"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowLeft, FiCalendar, FiChevronDown } from "react-icons/fi";
import { useGetSales } from "@/app/hooks/api/sales";
import type { SaleResponse } from "@/app/types";
import { currency } from "@/app/types";
import { watchTokenExpiration } from "@/app/api/auth/session/client";
import type { HomeClientProps } from "@/app/types/home-type";

const months = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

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

interface HistoryClientProps extends HomeClientProps {
  initialMonth: string;
  initialYear: string;
}

export default function HistoryClient({
  accessToken,
  initialMonth,
  initialYear,
}: HistoryClientProps) {
  const router = useRouter();
  const salesQuery = useGetSales(accessToken);
  const [year, setYear] = useState(initialYear);
  const [month, setMonth] = useState(initialMonth);

  useEffect(() => watchTokenExpiration(accessToken), [accessToken]);

  const updateFilters = (nextYear: string, nextMonth: string) => {
    setYear(nextYear);
    setMonth(nextMonth);

    const params = new URLSearchParams();
    if (nextYear) params.set("year", nextYear);
    if (nextMonth) params.set("month", nextMonth);
    const query = params.toString();
    router.replace(query ? `/history?${query}` : "/history", { scroll: false });
  };

  const sales = useMemo(() => salesQuery.data ?? [], [salesQuery.data]);
  const years = useMemo(
    () =>
      Array.from(
        new Set(
          sales
            .map(saleDate)
            .filter(
              (date): date is Date =>
                date !== null && !Number.isNaN(date.getTime()),
            )
            .map((date) => date.getFullYear()),
        ),
      ).sort((a, b) => b - a),
    [sales],
  );

  const filteredSales = useMemo(
    () =>
      sales
        .filter((sale) => {
          const date = saleDate(sale);
          if (!date || Number.isNaN(date.getTime())) return !year && !month;
          const matchesYear = !year || date.getFullYear() === Number(year);
          const matchesMonth = !month || date.getMonth() + 1 === Number(month);
          return matchesYear && matchesMonth;
        })
        .sort((a, b) => {
          const first = saleDate(a)?.getTime() ?? 0;
          const second = saleDate(b)?.getTime() ?? 0;
          return second - first;
        }),
    [month, sales, year],
  );

  const filteredTotal = filteredSales.reduce((sum, sale) => sum + sale.total, 0);

  return (
    <main className="page-shell min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 sm:px-6">
        <header className="page-header sticky top-0 z-20 flex items-center justify-between px-1 py-4 sm:py-5">
          <div className="flex items-center gap-3">
            <Link aria-label="Voltar para o início" className="icon-button" href="/home" title="Voltar">
              <FiArrowLeft size={21} aria-hidden="true" />
            </Link>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-600">
                Relatórios
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Histórico de vendas
              </h1>
            </div>
          </div>
          <FiCalendar className="text-emerald-700" size={25} aria-hidden="true" />
        </header>

        <section className="mt-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm" aria-label="Filtros do histórico">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Ano
              <div className="relative mt-1.5">
                <select
                  className="w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 pr-10 font-normal text-slate-900"
                  onChange={(event) => updateFilters(event.target.value, month)}
                  value={year}
                >
                  <option value="">Todos os anos</option>
                  {years.map((availableYear) => (
                    <option key={availableYear} value={availableYear}>
                      {availableYear}
                    </option>
                  ))}
                </select>
                <FiChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-800"
                  size={18}
                />
              </div>
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Mês
              <div className="relative mt-1.5">
                <select
                  className="w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 pr-10 font-normal text-slate-900"
                  onChange={(event) => updateFilters(year, event.target.value)}
                  value={month}
                >
                  <option value="">Todos os meses</option>
                  {months.map((monthName, index) => (
                    <option key={monthName} value={index + 1}>
                      {monthName}
                    </option>
                  ))}
                </select>
                <FiChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-800"
                  size={18}
                />
              </div>
            </label>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm text-slate-600">
            <span>{filteredSales.length} {filteredSales.length === 1 ? "dia fechado" : "dias fechados"}</span>
            <strong className="text-base text-emerald-700">{currency.format(filteredTotal)}</strong>
          </div>
        </section>

        <section aria-live="polite" className="flex-1 py-4">
          {salesQuery.isLoading ? (
            <div className="flex min-h-48 items-center justify-center rounded-xl bg-white text-sm text-slate-500">
              Carregando histórico...
            </div>
          ) : salesQuery.isError ? (
            <div className="flex min-h-48 flex-col items-center justify-center rounded-xl bg-white p-4 text-center">
              <p className="text-sm text-red-600">Não foi possível carregar o histórico de vendas.</p>
              <button className="mt-3 underline" onClick={() => salesQuery.refetch()} type="button">
                Tentar novamente
              </button>
            </div>
          ) : filteredSales.length === 0 ? (
            <div className="flex min-h-48 items-center justify-center rounded-xl bg-white p-4 text-center text-sm text-slate-500">
              Nenhuma venda fechada encontrada para esse período.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredSales.map((sale) => (
                <Link
                  className="product-card block bg-white p-4 transition hover:border-emerald-300 hover:shadow-md"
                  href={`/history/${sale.id}`}
                  key={sale.id}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold capitalize text-slate-800">{formatSaleDate(sale)}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {sale.total_items} {sale.total_items === 1 ? "item" : "itens"}
                        {sale.coworkers ? ` · ${sale.coworkers}` : ""}
                      </p>
                    </div>
                    <strong className="text-lg tabular-nums text-emerald-700">{currency.format(sale.total)}</strong>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
