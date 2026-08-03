"use client";

import Link from "next/link";
import { ArrowUpRight, PieChart } from "lucide-react";

import { useMonthlyFinance } from "@/hooks/useMonthlyFinance";

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function SpendingInsights() {
  const { carregado, despesasMes, gastosPorCategoria } = useMonthlyFinance();

  if (!carregado) {
    return <div className="h-64 animate-pulse rounded-[2rem] bg-white/70" />;
  }

  return (
    <section className="rounded-[2rem] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)] sm:p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Para onde foi</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">Gastos por categoria</h2>
        </div>
        <div className="rounded-2xl bg-slate-100 p-3 text-[#234E70]">
          <PieChart size={20} />
        </div>
      </div>

      {despesasMes === 0 ? (
        <div className="rounded-2xl bg-slate-50 px-4 py-7 text-center text-sm text-slate-500">
          Seus gastos deste mês aparecerão aqui.
        </div>
      ) : (
        <div className="space-y-5">
          {gastosPorCategoria.slice(0, 4).map((categoria) => (
            <div key={categoria.id}>
              <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                <span className="truncate font-medium text-slate-700">
                  {categoria.icone ? `${categoria.icone} ` : ""}
                  {categoria.nome}
                </span>
                <span className="font-semibold tabular-nums text-slate-900">{moeda(categoria.total)}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-[width] duration-500"
                  style={{ width: `${Math.max(categoria.percentual, 4)}%`, backgroundColor: categoria.cor }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <Link
        href="/relatorios"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#234E70] transition hover:opacity-70"
      >
        Ver análise completa <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
