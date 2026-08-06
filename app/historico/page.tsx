"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  SlidersHorizontal,
} from "lucide-react";

import { useFinance } from "@/context/FinanceContext";

import SearchBar from "@/components/history/SearchBar";
import FilterSheet from "@/components/history/FilterSheet";
import TransactionCard from "@/components/history/TransactionCard";

import { useCategory } from "@/context/CategoryContext";

export default function Historico() {
  const router = useRouter();

  const { lancamentos, carregado } = useFinance();
  const { categorias, subcategorias } = useCategory();

  const [busca, setBusca] = useState("");

  const [tipo, setTipo] = useState("todos");

  const [periodo, setPeriodo] =
    useState("todos");

  const [filtroAberto, setFiltroAberto] =
    useState(false);

  const filtrados = useMemo(() => {
    const texto = busca.toLowerCase();

    return lancamentos.filter((l) => {

      if (
        tipo === "receitas" &&
        l.categoriaId !== "receitas"
      )
        return false;

      if (
        tipo === "despesas" &&
        l.categoriaId === "receitas"
      )
        return false;

      const data = new Date(l.data);
      const hoje = new Date();

      if (periodo === "hoje" && data.toDateString() !== hoje.toDateString()) {
        return false;
      }

      if (
        periodo === "mes" &&
        (data.getMonth() !== hoje.getMonth() || data.getFullYear() !== hoje.getFullYear())
      ) {
        return false;
      }

      if (periodo === "ano" && data.getFullYear() !== hoje.getFullYear()) {
        return false;
      }

      const categoria = categorias.find((item) => item.id === l.categoriaId)?.nome.toLowerCase() ?? "";
      const sub = subcategorias.find((item) => item.id === l.subcategoriaId)?.nome.toLowerCase() ?? "";

      const descricao =
        l.descricao.toLowerCase();

      return (
        categoria.includes(texto) ||
        sub.includes(texto) ||
        descricao.includes(texto)
      );
    });
  }, [busca, categorias, lancamentos, periodo, subcategorias, tipo]);

  if (!carregado) return null;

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
              Histórico
            </h1>

            <p className="text-sm text-slate-500">
              Todos os lançamentos
            </p>
          </div>
        </div>

        <div className="mb-6 flex gap-3">

          <div className="flex-1">
            <SearchBar
              value={busca}
              onChange={setBusca}
            />
          </div>

          <button
            onClick={() =>
              setFiltroAberto(true)
            }
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm"
          >
            <SlidersHorizontal />
          </button>

        </div>

        {filtrados.length === 0 ? (
          <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
            Nenhum lançamento encontrado.
          </div>
        ) : (
          <div className="space-y-8">

  {Object.entries(

    filtrados.reduce((grupos, lancamento) => {

      const data = new Date(lancamento.data);

      const chave = data.toLocaleDateString(
        "pt-BR",
        {
          month: "long",
          year: "numeric",
        }
      );

      if (!grupos[chave]) {
        grupos[chave] = [];
      }

      grupos[chave].push(lancamento);

      return grupos;

    }, {} as Record<string, typeof filtrados>)

  ).map(([mes, itens]) => (

    <div key={mes}>

      <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">

        {mes}

      </h2>

      <div className="space-y-4">

        {itens.map((l) => (

          <TransactionCard
            key={l.id}
            lancamento={l}
          />

        ))}

      </div>

    </div>

  ))}

</div>
        )}

        <FilterSheet
          aberto={filtroAberto}
          onClose={() => setFiltroAberto(false)}
          tipo={tipo}
          periodo={periodo}
          setTipo={setTipo}
          setPeriodo={setPeriodo}
        />

      </div>
    </main>
  );
}
