"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@/components/ui/button";

import { Category } from "@/models/Category";
import { useCategory } from "@/context/CategoryContext";

type Props = {
  categoria?: Category;
};

export default function TransactionFormCategory({
  categoria,
}: Props) {
  const router = useRouter();

  const {
    categorias,
    salvarCategoria,
    atualizarCategoria,
    excluirCategoria,
  } = useCategory();

  const [nome, setNome] = useState(
    categoria?.nome ?? ""
  );

  const [cor, setCor] = useState(
    categoria?.cor ?? "#234E70"
  );

  const [icone, setIcone] = useState(
    categoria?.icone ?? "Circle"
  );

  const [ativo, setAtivo] = useState(
    categoria?.ativo ?? true
  );

  const [orcamento, setOrcamento] =
    useState(
      categoria?.orcamento
        ? String(categoria.orcamento)
        : ""
    );

  async function salvar() {
    if (!nome.trim()) {
      alert("Informe o nome.");
      return;
    }

    const id =
      categoria?.id ??
      nome
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "-");

    const dados: Category = {
      id,
      nome: nome.trim(),
      cor,
      icone,
      ativo,
      ordem:
        categoria?.ordem ??
        categorias.length + 1,

      orcamento:
        Number(
          orcamento.replace(",", ".")
        ) || 0,
    };

    if (categoria) {
      await atualizarCategoria(
        categoria.id,
        dados
      );
    } else {
      await salvarCategoria(dados);
    }

    router.push(
      "/configuracoes/categorias"
    );
  }

  async function excluir() {
    if (!categoria) return;

    if (
      !confirm(
        "Deseja realmente excluir esta categoria?"
      )
    ) {
      return;
    }

    await excluirCategoria(categoria.id);

    router.push(
      "/configuracoes/categorias"
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F6F8]">
      <div className="mx-auto max-w-md p-6">

        <h1 className="mb-8 mt-8 text-2xl font-bold text-[#234E70]">
          {categoria
            ? "Editar Categoria"
            : "Nova Categoria"}
        </h1>

        <div className="space-y-5">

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

          <div>
            <label className="mb-2 block text-sm font-medium">
              Cor
            </label>

            <input
              type="color"
              value={cor}
              onChange={(e) =>
                setCor(e.target.value)
              }
              className="h-14 w-full rounded-xl border bg-white p-2"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Ícone
            </label>

            <input
              value={icone}
              onChange={(e) =>
                setIcone(e.target.value)
              }
              className="h-14 w-full rounded-2xl border bg-white px-4"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Orçamento mensal
            </label>

            <input
              type="number"
              step="0.01"
              min="0"
              value={orcamento}
              onChange={(e) =>
                setOrcamento(e.target.value)
              }
              placeholder="0,00"
              className="h-14 w-full rounded-2xl border bg-white px-4"
            />

            <p className="mt-2 text-xs text-slate-500">
              Informe quanto pretende gastar por mês nesta categoria.
              Deixe em branco para não definir um orçamento.
            </p>
          </div>

          <label className="flex items-center gap-3">

            <input
              type="checkbox"
              checked={ativo}
              onChange={(e) =>
                setAtivo(e.target.checked)
              }
            />

            Categoria ativa

          </label>

          <div className="flex gap-4 pt-4">

            {categoria && (
              <button
                onClick={excluir}
                className="h-14 rounded-2xl bg-red-500 px-6 text-white"
              >
                Excluir
              </button>
            )}

            <button
              onClick={() => router.back()}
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