import Image from "next/image";
import Link from "next/link";
import { Logoheight, logoWidth } from "../constants";
import { tallyLogo } from "@/assets";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-12">
      <section className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-8 shadow-xl shadow-emerald-100/60 sm:p-12">
        <div className="flex items-center gap-3">
          <Image
            className="rounded-2xl"
            src={tallyLogo}
            alt="Logo Tally"
            width={logoWidth}
            height={Logoheight}
          />
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Tally
          </span>
        </div>
        <p className="mt-10 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">
          Comece agora
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Criar uma conta
        </h1>
        <p className="mt-3 text-slate-500">
          Cadastre sua empresa para começar a organizar suas vendas.
        </p>

        <form className="mt-9 space-y-5" method="post">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              Nome
            </span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
              name="name"
              type="text"
              required
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              E-mail
            </span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              Senha
            </span>
            <input
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
              name="password"
              type="password"
              autoComplete="new-password"
              required
            />
          </label>
          <button
            className="w-full rounded-xl bg-emerald-600 px-4 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
            type="submit"
          >
            Criar conta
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
      </section>
    </main>
  );
}
