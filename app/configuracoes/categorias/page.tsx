"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil, Plus } from "lucide-react";

import { useCategory } from "@/context/CategoryContext";

export default function CategoriasPage() {
  const router = useRouter();

  const { categorias } = useCategory();

  return (
    <main className="min-h-screen bg-[#F4F6F8]">
      <div className="mx-auto max-w-md p-6">

        <div className="mb-8 mt-8 flex items-center gap-4">

          <button
            onClick={() => router.back()}
            className="rounded-xl bg-white p-3 shadow"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-[#234E70]">
              Categorias
            </h1>

            <p className="text-sm text-slate-500">
              Gerenciar categorias
            </p>
          </div>

        </div>

        <div className="space-y-3">

          {categorias.map((categoria) => (

            <button
              key={categoria.id}
              onClick={() =>
                router.push(
                  `/configuracoes/categorias/${categoria.id}`
                )
              }
              className="flex w-full items-center rounded-2xl bg-white p-4 shadow"
            >

              <div
                className="mr-4 h-4 w-4 rounded-full"
                style={{
                  background: categoria.cor,
                }}
              />

              <div className="flex-1 text-left">

                <p className="font-semibold">
                  {categoria.nome}
                </p>

                <p className="text-sm text-gray-500">
                  {categoria.id}
                </p>

              </div>

              <Pencil
                size={18}
                className="text-gray-500"
              />

            </button>

          ))}

        </div>

        <button
          onClick={() =>
            router.push(
              "/configuracoes/categorias/nova"
            )
          }
          className="fixed bottom-24 right-8 rounded-full bg-[#234E70] p-4 text-white shadow-lg"
        >
          <Plus size={28} />
        </button>

      </div>
    </main>
  );
}