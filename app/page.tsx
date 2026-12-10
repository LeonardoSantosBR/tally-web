import { cookies } from "next/headers";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Logoheight, logoWidth } from "./constants";
import { tallyLogo } from "@/assets";
import { SignInForm } from "@/app/components/forms";
import { AuthBackground } from "@/app/components/auth/auth-background";

export const instant = false;

export default async function SignInPage() {
  const accessToken = (await cookies()).get("access_token")?.value;
  if (accessToken) redirect("/home");

  return (
    <main className="auth-page flex min-h-screen items-center justify-center bg-white px-6 py-12">
      <AuthBackground />
      <section className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-emerald-100 bg-white/95 shadow-xl shadow-emerald-100/60 backdrop-blur-sm lg:grid-cols-[1.05fr_0.95fr]">
        <div className="hidden bg-emerald-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Image className="rounded-2xl" src={tallyLogo} alt="Logo Tally" width={logoWidth} height={Logoheight} />
              <span className="text-2xl font-bold tracking-tight">Tally</span>
            </div>
            <div className="mt-24 max-w-md">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-100">Organize melhor</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight">Sua rotina de vendas, mais simples.</h1>
              <p className="mt-5 text-lg leading-8 text-emerald-50">Acompanhe seu negócio com clareza e tome decisões com mais confiança.</p>
            </div>
          </div>
          <p className="text-sm text-emerald-100">Gestão simples para todos os dias.</p>
        </div>

        <div className="p-8 sm:p-12 lg:p-16">
          <div className="mb-10 lg:hidden">
            <div className="flex items-center gap-3">
              <Image className="rounded-2xl" src={tallyLogo} alt="Logo Tally" width={44} height={44} />
              <span className="text-2xl font-bold tracking-tight text-slate-900">Tally</span>
            </div>
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">Bem-vindo de volta</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Entrar na sua conta</h2>
          <p className="mt-3 text-slate-500">Acesse seu painel para continuar.</p>
          <SignInForm />
        </div>
      </section>
    </main>
  );
}
