"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Pencil,
  Plus,
} from "lucide-react";

import { useCategory } from "@/context/CategoryContext";

export default function SubcategoriasPage() {
  const router = useRouter();

  const {
    categorias,
    subcategorias,
  } = useCategory();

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
              Subcategorias
            </h1>

            <p className="text-sm text-slate-500">
              Gerenciar subcategorias
            </p>
          </div>

        </div>

        <div className="space-y-6">

          {categorias.map((categoria) => {

            const lista =
              subcategorias.filter(
                (s) =>
                  s.categoriaId ===
                  categoria.id
              );

            if (
              lista.length === 0
            )
              return null;

            return (
              <div key={categoria.id}>

                <h2 className="mb-3 text-lg font-semibold text-[#234E70]">
                  {categoria.nome}
                </h2>

                <div className="space-y-2">

                  {lista.map(
                    (subcategoria) => (

                      <button
                        key={
                          subcategoria.id
                        }
                        onClick={() =>
                          router.push(
                            `/configuracoes/subcategorias/${subcategoria.id}`
                          )
                        }
                        className="flex w-full items-center rounded-2xl bg-white p-4 shadow"
                      >

                        <div className="flex-1 text-left">

                          <p className="font-semibold">
                            {
                              subcategoria.nome
                            }
                          </p>

                          <p className="text-sm text-gray-500">
                            {
                              subcategoria.id
                            }
                          </p>

                        </div>

                        <Pencil
                          size={18}
                          className="text-gray-500"
                        />

                      </button>

                    )
                  )}

                </div>

              </div>
            );
          })}

        </div>

        <button
          onClick={() =>
            router.push(
              "/configuracoes/subcategorias/nova"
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