import { cookies } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Logoheight, logoWidth } from "../constants";
import { tallyLogo } from "@/assets";
import { SignUpForm } from "@/app/components/forms";
import { AuthBackground } from "@/app/components/auth/auth-background";

export const instant = false;

export default async function SignUpPage() {
  const accessToken = (await cookies()).get("access_token")?.value;
  if (accessToken) redirect("/home");

  return (
    <main className="auth-page flex min-h-screen items-center justify-center bg-white px-6 py-12">
      <AuthBackground />
      <section className="relative z-10 w-full max-w-md rounded-3xl border border-emerald-100 bg-white/95 p-8 shadow-xl shadow-emerald-100/60 backdrop-blur-sm sm:p-12">
        <div className="flex items-center gap-3">
          <Image className="rounded-2xl" src={tallyLogo} alt="Logo Tally" width={logoWidth} height={Logoheight} />
          <span className="text-2xl font-bold tracking-tight text-slate-900">Tally</span>
        </div>
        <p className="mt-10 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Comece agora</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Criar uma conta</h1>
        <p className="mt-3 text-slate-500">Cadastre sua empresa para começar a organizar suas vendas.</p>
        <SignUpForm />
      </section>
    </main>
  );
}
