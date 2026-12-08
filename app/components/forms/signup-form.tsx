"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useSignIn } from "@/app/hooks/api/auth";
import { useCreateUser } from "@/app/hooks/api/users";
import { getAuthErrorMessage } from "@/app/api/auth/errors";
import { persistSession } from "@/app/api/auth/session/actions/persist-session";

export function SignUpForm() {
  const router = useRouter();
  const createUser = useCreateUser();
  const signIn = useSignIn();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>();
  const pending = createUser.isPending || signIn.isPending;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(undefined);

    try {
      await createUser.mutateAsync({
        business_description: businessDescription,
        email,
        name,
        password,
      });
      const tokens = await signIn.mutateAsync({ email, password });
      await persistSession(tokens);
      router.replace("/home");
      router.refresh();
    } catch (mutationError) {
      setError(getAuthErrorMessage(mutationError));
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="mt-9 space-y-5">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Nome
          </span>
          <input
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            E-mail
          </span>
          <input
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Descrição do negócio
          </span>
          <input
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            name="business_description"
            type="text"
            placeholder="Ex: Lanchonete"
            value={businessDescription}
            onChange={(event) => setBusinessDescription(event.target.value)}
            required
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-700">
            Senha
          </span>
          <input
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        {error ? (
          <p aria-live="polite" className="text-sm text-red-600">
            {error}
          </p>
        ) : null}
        <button
          className="w-full rounded-xl bg-emerald-600 px-4 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={pending}
          type="submit"
        >
          {pending ? "Criando conta..." : "Criar conta"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Já possui conta?{" "}
        <Link
          className="font-semibold text-emerald-600 underline underline-offset-4 hover:text-emerald-700"
          href="/"
        >
          Entrar
        </Link>
      </p>
    </>
  );
}
