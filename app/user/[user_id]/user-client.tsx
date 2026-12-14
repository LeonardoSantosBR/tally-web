"use client";

import Avatar from "@mui/material/Avatar";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FiArrowLeft, FiCamera } from "react-icons/fi";
import { useGetUsersById, useUpdateUser } from "@/app/hooks/api/users";

type UserClientProps = { accessToken: string; userId: string };

export default function UserClient({ accessToken, userId }: UserClientProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const userQuery = useGetUsersById(userId, accessToken);
  const updateUser = useUpdateUser(userId, accessToken);
  const [name, setName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [avatar, setAvatar] = useState<File>();

  useEffect(() => {
    if (!userQuery.data) return;
    setName(userQuery.data.name);
    setBusinessDescription(userQuery.data.business_description);
  }, [userQuery.data]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateUser.mutate(
      { name, business_description: businessDescription, avatar },
      { onSuccess: () => userQuery.refetch() },
    );
  };

  if (userQuery.isLoading) {
    return (
      <main className="page-shell min-h-screen p-6 text-slate-500">
        Carregando usuário...
      </main>
    );
  }

  if (!userQuery.data) {
    return (
      <main className="page-shell min-h-screen p-6 text-red-600">
        Não foi possível carregar o usuário.
      </main>
    );
  }

  const user = userQuery.data;
  const avatarPreview = avatar
    ? URL.createObjectURL(avatar)
    : (user.avatar_path ?? undefined);

  return (
    <main className="page-shell min-h-screen text-slate-900">
      <div className="mx-auto w-full max-w-2xl px-4 py-6 sm:px-6">
        <button
          className="icon-button mb-5"
          onClick={() => router.back()}
          type="button"
          aria-label="Voltar"
        >
          <FiArrowLeft size={21} />
        </button>
        <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-slate-900">Meu perfil</h1>
          <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <div className="flex items-center gap-4">
              <Avatar
                alt={user.name}
                src={avatarPreview}
                sx={{ width: 82, height: 82 }}
              />
              <div>
                <button
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  onClick={() => fileInputRef.current?.click()}
                  type="button"
                >
                  <FiCamera /> Alterar avatar
                </button>
                <input
                  ref={fileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => setAvatar(event.target.files?.[0])}
                  type="file"
                />
              </div>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Nome
              </span>
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500 focus:bg-white"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Descrição do negócio
              </span>
              <textarea
                className="min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500 focus:bg-white"
                value={businessDescription}
                onChange={(event) => setBusinessDescription(event.target.value)}
                required
              />
            </label>
            {updateUser.isError ? (
              <p className="text-sm text-red-600">
                Não foi possível atualizar seus dados.
              </p>
            ) : null}
            {updateUser.isSuccess ? (
              <p className="text-sm text-emerald-700">
                Dados atualizados com sucesso.
              </p>
            ) : null}
            <button
              className="w-full rounded-xl bg-emerald-700 py-3.5 font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
              disabled={updateUser.isPending}
              type="submit"
            >
              {updateUser.isPending ? "Salvando..." : "Salvar alterações"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
