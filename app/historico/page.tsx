"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";

import MonthSelector from "@/components/dashboard/MonthSelector";
import FilterSheet from "@/components/history/FilterSheet";
import SearchBar from "@/components/history/SearchBar";
import TransactionCard from "@/components/history/TransactionCard";
import { useCategory } from "@/context/CategoryContext";
import { useFinance } from "@/context/FinanceContext";
import { useMonth } from "@/context/MonthContext";

function dataFinanceira(valor: string) {
  const dataCurta = /^(\d{4})-(\d{2})-(\d{2})/.exec(valor);

  if (dataCurta) {
    return new Date(
      Number(dataCurta[1]),
      Number(dataCurta[2]) - 1,
      Number(dataCurta[3]),
      12
    );
  }

  return new Date(valor);
}

export default function Historico() {
  const router = useRouter();
  const { lancamentos, carregado } = useFinance();
  const { categorias, subcategorias } = useCategory();
  const { mesSelecionado, tituloMes } = useMonth();

  const [busca, setBusca] = useState("");
  const [tipo, setTipo] = useState("todos");
  const [filtroAberto, setFiltroAberto] = useState(false);

  const filtrados = useMemo(() => {
    const texto = busca.toLowerCase();

    return lancamentos.filter((lancamento) => {
      if (
        lancamento.categoriaId === "receitas"
          ? tipo === "despesas"
          : tipo === "receitas"
      ) {
        return false;
      }

      const data = dataFinanceira(lancamento.data);

      if (
        data.getMonth() !== mesSelecionado.getMonth() ||
        data.getFullYear() !== mesSelecionado.getFullYear()
      ) {
        return false;
      }

      const categoria =
        categorias.find((item) => item.id === lancamento.categoriaId)?.nome.toLowerCase() ?? "";
      const subcategoria =
        subcategorias.find((item) => item.id === lancamento.subcategoriaId)?.nome.toLowerCase() ?? "";

      return (
        categoria.includes(texto) ||
        subcategoria.includes(texto) ||
        lancamento.descricao.toLowerCase().includes(texto)
      );
    }).sort(
      (a, b) =>
        dataFinanceira(b.data).getTime() -
        dataFinanceira(a.data).getTime()
    );
  }, [busca, categorias, lancamentos, mesSelecionado, subcategorias, tipo]);

  if (!carregado) return null;

  return (
    <main className="min-h-screen bg-[#F4F6F8]">
      <div className="mx-auto max-w-md p-6">
        <header className="mb-6 mt-8 flex items-center gap-4">
          <button
            type="button"
            aria-label="Voltar"
            onClick={() => router.back()}
            className="rounded-xl bg-white p-3 shadow"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-[#234E70]">Histórico</h1>
            <p className="text-sm capitalize text-slate-500">
              Lançamentos de {tituloMes}
            </p>
          </div>
        </header>

        <section className="mb-6 rounded-3xl bg-[#234E70] p-4 shadow-sm">
          <MonthSelector />
        </section>

        <div className="mb-6 flex gap-3">
          <div className="flex-1">
            <SearchBar value={busca} onChange={setBusca} />
          </div>

          <button
            type="button"
            aria-label="Filtrar lançamentos"
            onClick={() => setFiltroAberto(true)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm"
          >
            <SlidersHorizontal />
          </button>
        </div>

        {filtrados.length === 0 ? (
          <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
            Nenhum lançamento encontrado para este mês.
          </div>
        ) : (
          <section>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
              {tituloMes}
            </h2>

            <div className="space-y-4">
              {filtrados.map((lancamento) => (
                <TransactionCard key={lancamento.id} lancamento={lancamento} />
              ))}
            </div>
          </section>
        )}

        <FilterSheet
          aberto={filtroAberto}
          onClose={() => setFiltroAberto(false)}
          tipo={tipo}
          setTipo={setTipo}
        />
      </div>
    </main>
  );
}
