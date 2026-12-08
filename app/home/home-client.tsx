"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  useCreateUserProduct,
  useDeleteUserProduct,
  useGetUserProducts,
  useUpdateUserProduct,
} from "@/app/hooks/api/user_products";
import { useCreateSale } from "@/app/hooks/api/sales";
import type {
  CreateUserProductPayload,
  CreateSalePayload,
  UserProductResponse,
} from "@/app/types/api";

type HomeClientProps = {
  accessToken: string;
};

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function formatCurrency(value: number) {
  return currency.format(value);
}

function ProductCard({
  accessToken,
  product,
}: {
  accessToken: string;
  product: UserProductResponse;
}) {
  const updateProduct = useUpdateUserProduct(product.id, accessToken);
  const deleteProduct = useDeleteUserProduct(product.id, accessToken);
  const [editVisible, setEditVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [bulkVisible, setBulkVisible] = useState(false);
  const [bulkQuantity, setBulkQuantity] = useState("");

  const total = product.price * product.quantity;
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
            className="text-xl text-red-700 transition hover:text-red-800 disabled:opacity-40"
            disabled={isPending}
            onClick={() => setDeleteVisible(true)}
            type="button"
          >
            ×
          </button>
          <button
            aria-label={`Editar ${product.name}`}
            className="text-base text-slate-500 transition hover:text-slate-700 disabled:opacity-40"
            disabled={isPending}
            onClick={() => setEditVisible(true)}
            type="button"
          >
            ✎
          </button>

          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-slate-800">
              {product.name}
            </h2>
            <p className="text-sm text-slate-400">
              {formatCurrency(product.price)} cada
            </p>
          </div>
        </div>

        <div className="ml-4 flex items-end gap-1 text-right">
          <div>
            <p className="text-base font-semibold text-slate-800">
              {formatCurrency(total)}
            </p>
            <div className="mt-1 flex items-center justify-end gap-3">
              <button
                aria-label={`Diminuir quantidade de ${product.name}`}
                className="text-xl text-red-500 transition hover:text-red-600 disabled:text-slate-300"
                disabled={isPending || product.quantity === 0}
                onClick={() => changeQuantity(-1)}
                type="button"
              >
                −
              </button>
              <span className="min-w-4 text-center text-base text-slate-800">
                {product.quantity}
              </span>
              <button
                aria-label={`Aumentar quantidade de ${product.name}`}
                className="text-xl text-emerald-600 transition hover:text-emerald-700 disabled:opacity-40"
                disabled={isPending}
                onClick={() => changeQuantity(1)}
                type="button"
              >
                +
              </button>
              <button
                aria-label={`Adicionar varias unidades de ${product.name}`}
                className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:opacity-40"
                disabled={isPending}
                onClick={() => setBulkVisible(true)}
                type="button"
              >
                +vários
              </button>
            </div>
          </div>
        </div>
      </article>

      {editVisible ? (
        <EditProductModal
          onClose={() => setEditVisible(false)}
          onSave={(payload) => {
            updateProduct.mutate(payload, {
              onSuccess: () => setEditVisible(false),
            });
          }}
          product={product}
        />
      ) : null}

      {deleteVisible ? (
        <Dialog title="Remover produto?" onClose={() => setDeleteVisible(false)}>
          <p className="mb-6 text-sm text-slate-400">
            {product.name} será removido da lista.
          </p>
          <div className="flex w-full gap-3">
            <button
              className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
              onClick={() => setDeleteVisible(false)}
              type="button"
            >
              Cancelar
            </button>
            <button
              className="flex-1 rounded-2xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600 disabled:opacity-50"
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
        </Dialog>
      ) : null}

      {bulkVisible ? (
        <Dialog
          title="Adicionar em massa"
          onClose={() => {
            setBulkQuantity("");
            setBulkVisible(false);
          }}
        >
          <p className="mb-3 text-sm text-slate-400">
            Quantas unidades de {product.name}?
          </p>
          <input
            autoFocus
            className="mb-4 w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
            inputMode="numeric"
            onChange={(event) => setBulkQuantity(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") addMany();
            }}
            placeholder="Ex: 20"
            type="text"
            value={bulkQuantity}
          />
          <div className="flex gap-3">
            <button
              className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
              onClick={() => setBulkVisible(false)}
              type="button"
            >
              Cancelar
            </button>
            <button
              className="flex-1 rounded-2xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
              disabled={isPending}
              onClick={addMany}
              type="button"
            >
              Adicionar
            </button>
          </div>
        </Dialog>
      ) : null}
    </>
  );
}

function Dialog({
  children,
  onClose,
  title,
}: {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
}) {
  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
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

function EditProductModal({
  onClose,
  onSave,
  product,
}: {
  onClose: () => void;
  onSave: (payload: CreateUserProductPayload) => void;
  product: UserProductResponse;
}) {
  const [name, setName] = useState(product.name);
  const [quantity, setQuantity] = useState(String(product.quantity));
  const [price, setPrice] = useState(String(product.price).replace(".", ","));

  const save = () => {
    const parsedQuantity = Number.parseInt(quantity, 10);
    const parsedPrice = Number.parseFloat(price.replace(",", "."));
    if (
      !name.trim() ||
      Number.isNaN(parsedQuantity) ||
      parsedQuantity < 0 ||
      Number.isNaN(parsedPrice) ||
      parsedPrice <= 0
    ) {
      return;
    }

    onSave({ name: name.trim(), quantity: parsedQuantity, price: parsedPrice });
  };

  return (
    <Dialog title="Editar produto" onClose={onClose}>
      <label className="mb-3 block">
        <span className="mb-1 block text-sm text-emerald-700">Nome</span>
        <input
          className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
          onChange={(event) => setName(event.target.value)}
          type="text"
          value={name}
        />
      </label>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm text-emerald-700">
            Quantidade
          </span>
          <input
            className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
            inputMode="numeric"
            onChange={(event) => setQuantity(event.target.value)}
            type="text"
            value={quantity}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-emerald-700">
            Preço unitário
          </span>
          <input
            className="w-full rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
            inputMode="decimal"
            onChange={(event) => setPrice(event.target.value)}
            type="text"
            value={price}
          />
        </label>
      </div>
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
          onClick={save}
          type="button"
        >
          Salvar
        </button>
      </div>
    </Dialog>
  );
}

function AddProductModal({
  isPending,
  onClose,
  onSave,
}: {
  isPending: boolean;
  onClose: () => void;
  onSave: (payload: CreateUserProductPayload) => void;
}) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("0");
  const [price, setPrice] = useState("");

  const save = () => {
    const parsedQuantity = Number.parseInt(quantity, 10);
    const parsedPrice = Number.parseFloat(price.replace(",", "."));
    if (
      !name.trim() ||
      Number.isNaN(parsedQuantity) ||
      parsedQuantity < 0 ||
      Number.isNaN(parsedPrice) ||
      parsedPrice <= 0
    ) {
      return;
    }

    onSave({ name: name.trim(), quantity: parsedQuantity, price: parsedPrice });
  };

  return (
    <Dialog title="Novo item" onClose={onClose}>
      <label className="mb-4 block">
        <span className="mb-1 block text-sm text-emerald-700">Nome</span>
        <input
          autoFocus
          className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-500"
          onChange={(event) => setName(event.target.value)}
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
            onChange={(event) => setQuantity(event.target.value)}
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
            onChange={(event) => setPrice(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") save();
            }}
            placeholder="0,00"
            type="text"
            value={price}
          />
        </label>
      </div>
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

function CloseDayModal({
  isPending,
  onClose,
  onConfirm,
  total,
  totalItems,
}: {
  isPending: boolean;
  onClose: () => void;
  onConfirm: (coworkers: string) => void;
  total: number;
  totalItems: number;
}) {
  const [coworkers, setCoworkers] = useState("");
  const canSubmit = coworkers.trim().length >= 2 && !isPending;

  return (
    <Dialog title="Fechar o caixa?" onClose={isPending ? () => { } : onClose}>
      <p className="text-base font-semibold text-emerald-600">
        Total do dia: {formatCurrency(total)}
      </p>
      <p className="mb-5 mt-1 text-sm text-slate-400">
        {totalItems} {totalItems === 1 ? "item vendido" : "itens vendidos"}
      </p>
      <label className="block">
        <span className="mb-1 block text-sm text-emerald-700">
          Responsáveis
        </span>
        <input
          autoFocus
          className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-base text-slate-800 outline-none transition focus:border-emerald-600"
          disabled={isPending}
          onChange={(event) => setCoworkers(event.target.value)}
          placeholder="Ex: Marcelo e Ana"
          value={coworkers}
        />
      </label>
      <div className="mt-6 flex w-full gap-3">
        <button
          className="flex-1 rounded-2xl border border-slate-300 py-3 font-semibold text-slate-800 transition hover:bg-slate-50 disabled:opacity-40"
          disabled={isPending}
          onClick={onClose}
          type="button"
        >
          Voltar
        </button>
        <button
          className="flex-1 rounded-2xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={!canSubmit}
          onClick={() => onConfirm(coworkers.trim())}
          type="button"
        >
          {isPending ? "Salvando..." : "Confirmar"}
        </button>
      </div>
    </Dialog>
  );
}

export default function HomeClient({ accessToken }: HomeClientProps) {
  const router = useRouter();
  const [addVisible, setAddVisible] = useState(false);
  const [closeVisible, setCloseVisible] = useState(false);
  const productsQuery = useGetUserProducts(undefined, undefined, accessToken);
  const createProduct = useCreateUserProduct(accessToken);
  const createSale = useCreateSale(accessToken);
  const products = productsQuery.data?.data ?? [];
  const total = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );
  const totalItems = products.reduce((sum, product) => sum + product.quantity, 0);
  const dateLabel = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  const saveProduct = (payload: CreateUserProductPayload) => {
    createProduct.mutate(payload, {
      onSuccess: () => setAddVisible(false),
    });
  };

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
      onSuccess: () => setCloseVisible(false),
    });
  };

  return (
    <main className="h-screen overflow-hidden bg-slate-100 text-slate-900">
      <div className="mx-auto flex h-full w-full max-w-3xl flex-col px-4 py-6">
        <header className="flex items-start justify-between px-5 py-4">
          <div>
            <p className="text-xl text-slate-400">{dateLabel}</p>
            <h1 className="mt-1 text-3xl font-bold text-emerald-700">
              {formatCurrency(total)}
            </h1>
            <p className="mt-1 text-base text-slate-400">
              {totalItems} {totalItems === 1 ? "item" : "itens"} · dia em aberto
            </p>
          </div>
          <button
            aria-label="Sair da conta"
            className="rounded-full p-3 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            onClick={async () => {
              await fetch("/api/auth/session", { method: "DELETE" });
              router.replace("/");
              router.refresh();
            }}
            title="Sair"
            type="button"
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 8.25V6.75A2.25 2.25 0 0 0 12.75 4.5h-6A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25h6A2.25 2.25 0 0 0 15 17.25v-1.5" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 12h9m0 0-3-3m3 3-3 3" />
            </svg>
          </button>
        </header>

        <button
          className="mb-4 rounded-2xl bg-emerald-700 py-4 text-base font-semibold text-white transition hover:bg-emerald-800"
          onClick={() => setAddVisible(true)}
          type="button"
        >
          + Novo item
        </button>

        {addVisible ? (
          <AddProductModal
            isPending={createProduct.isPending}
            onClose={() => setAddVisible(false)}
            onSave={saveProduct}
          />
        ) : null}

        <section aria-live="polite" className="min-h-0 flex-1 overflow-hidden">
          {productsQuery.isLoading ? (
            <div className="flex min-h-64 items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 text-center text-sm text-slate-400">
              Carregando produtos...
            </div>
          ) : productsQuery.isError ? (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-red-100 bg-white px-6 text-center">
              <p className="text-sm text-red-600">
                Não foi possível carregar os produtos.
              </p>
              <button
                className="mt-3 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                onClick={() => productsQuery.refetch()}
                type="button"
              >
                Tentar novamente
              </button>
            </div>
          ) : products.length === 0 ? (
            <div className="flex min-h-64 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/70 px-6 text-center text-sm text-slate-400">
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
          className="mt-4 rounded-2xl border border-slate-300 bg-black py-4 text-base font-semibold text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={products.length === 0}
          onClick={() => setCloseVisible(true)}
          type="button"
        >
          Fechar dia
        </button>

        {closeVisible ? (
          <CloseDayModal
            isPending={createSale.isPending}
            onClose={() => setCloseVisible(false)}
            onConfirm={closeDay}
            total={total}
            totalItems={totalItems}
          />
        ) : null}
      </div>
    </main>
  );
}
