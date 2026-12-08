import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Logoheight, logoWidth } from "./constants";
import { tallyLogo } from "@/assets";

export const instant = false;

export default async function SignInPage() {
  const accessToken = (await cookies()).get("access_token")?.value;
  if (accessToken) redirect("/home");

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-12">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-xl shadow-emerald-100/60 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="hidden bg-emerald-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Image
                className="rounded-2xl"
                src={tallyLogo}
                alt="Logo Tally"
                width={logoWidth}
                height={Logoheight}
              />
              <span className="text-2xl font-bold tracking-tight">Tally</span>
            </div>
            <div className="mt-24 max-w-md">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-100">
                Organize melhor
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight">
                Sua rotina de vendas, mais simples.
              </h1>
              <p className="mt-5 text-lg leading-8 text-emerald-50">
                Acompanhe seu negócio com clareza e tome decisões com mais
                confiança.
              </p>
            </div>
          </div>
          <p className="text-sm text-emerald-100">
            Gestão simples para todos os dias.
          </p>
        </div>

        <div className="p-8 sm:p-12 lg:p-16">
          <div className="mb-10 lg:hidden">
            <div className="flex items-center gap-3">
              <Image
                className="rounded-2xl"
                src={tallyLogo}
                alt="Logo Tally"
                width={44}
                height={44}
              />
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Tally
              </span>
            </div>
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">
            Bem-vindo de volta
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            Entrar na sua conta
          </h2>
          <p className="mt-3 text-slate-500">
            Acesse seu painel para continuar.
          </p>

          <form className="mt-9 space-y-5" method="post">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                E-mail
              </span>
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="voce@empresa.com"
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
                autoComplete="current-password"
                placeholder="••••••••"
                required
              />
            </label>
            <button
              className="w-full rounded-xl bg-emerald-600 px-4 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
              type="submit"
            >
              Entrar
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            Não possui conta?{" "}
            <Link
              className="font-semibold text-emerald-600 underline underline-offset-4 hover:text-emerald-700"
              href="/signup"
            >
              Cadastre-se
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
