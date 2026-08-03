"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@/components/ui/button";

import { Subcategory } from "@/models/Subcategory";
import { useCategory } from "@/context/CategoryContext";

type Props = {
  subcategoria?: Subcategory;
};

export default function TransactionFormSubcategory({
  subcategoria,
}: Props) {
  const router = useRouter();

  const {
    categorias,
    subcategorias,
    salvarSubcategoria,
    atualizarSubcategoria,
    excluirSubcategoria,
  } = useCategory();

  const [categoriaId, setCategoriaId] =
    useState(
      subcategoria?.categoriaId ?? ""
    );

  const [nome, setNome] = useState(
    subcategoria?.nome ?? ""
  );

  const [ativo, setAtivo] =
    useState(
      subcategoria?.ativo ?? true
    );

  async function salvar() {
    if (!categoriaId || !nome.trim()) {
      alert(
        "Informe a categoria e o nome."
      );
      return;
    }

    const id =
      subcategoria?.id ??
      nome
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "-");

    const dados: Subcategory = {
      id,
      categoriaId,
      nome: nome.trim(),
      ativo,
      ordem:
        subcategoria?.ordem ??
        subcategorias.length + 1,
    };

    if (subcategoria) {
      await atualizarSubcategoria(
        subcategoria.id,
        dados
      );
    } else {
      await salvarSubcategoria(dados);
    }

    router.push(
      "/configuracoes/subcategorias"
    );
  }

  async function excluir() {
    if (!subcategoria) return;

    if (
      !confirm(
        "Deseja excluir esta subcategoria?"
      )
    ) {
      return;
    }

    await excluirSubcategoria(
      subcategoria.id
    );

    router.push(
      "/configuracoes/subcategorias"
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F6F8]">
      <div className="mx-auto max-w-md p-6">

        <h1 className="mb-8 mt-8 text-2xl font-bold text-[#234E70]">
          {subcategoria
            ? "Editar Subcategoria"
            : "Nova Subcategoria"}
        </h1>

        <div className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Categoria
            </label>

            <select
              value={categoriaId}
              onChange={(e) =>
                setCategoriaId(
                  e.target.value
                )
              }
              className="h-14 w-full rounded-2xl border bg-white px-4"
            >
              <option value="">
                Selecione...
              </option>

              {categorias.map((c) => (
                <option
                  key={c.id}
                  value={c.id}
                >
                  {c.nome}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Nome
            </label>

            <input
              value={nome}
              onChange={(e) =>
                setNome(e.target.value)
              }
              className="h-14 w-full rounded-2xl border bg-white px-4"
            />
          </div>

          <label className="flex items-center gap-3">

            <input
              type="checkbox"
              checked={ativo}
              onChange={(e) =>
                setAtivo(
                  e.target.checked
                )
              }
            />

            Subcategoria ativa

          </label>

          <div className="flex gap-4 pt-4">

            {subcategoria && (
              <button
                onClick={excluir}
                className="rounded-2xl bg-red-500 px-6 text-white"
              >
                Excluir
              </button>
            )}

            <button
              onClick={() =>
                router.back()
              }
              className="h-14 flex-1 rounded-2xl border bg-white"
            >
              Cancelar
            </button>

            <Button
              className="h-14 flex-1"
              onClick={salvar}
            >
              Salvar
            </Button>

          </div>

        </div>

      </div>
    </main>
  );
}