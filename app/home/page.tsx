import { cookies } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";
import logo from "@/assets/logo.png";

export const instant = false;

export default async function HomePage() {
  const accessToken = (await cookies()).get("access_token")?.value;
  if (!accessToken) redirect("/");

  return (
    <main className="min-h-screen bg-white p-6 sm:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm shadow-emerald-100/60">
          <div className="flex items-center gap-3">
            <Image
              className="rounded-xl"
              src={logo}
              alt="Logo Tally"
              width={40}
              height={40}
            />
            <span className="text-xl font-bold text-slate-900">Tally</span>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
            Online
          </span>
        </div>
        <section className="mt-8 rounded-3xl bg-emerald-600 p-8 text-white shadow-xl shadow-emerald-100 sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-100">
            Painel principal
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Bem-vindo ao Tally
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-8 text-emerald-50">
            Seu espaço para acompanhar as vendas e organizar a rotina do
            negócio.
          </p>
        </section>
      </div>
    </main>
  );
}
