"use client";

import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

import { useMonthlyFinance } from "@/hooks/useMonthlyFinance";

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function SummaryCards() {
  const { carregado, despesasMes, percentualComprometido, receitasMes } = useMonthlyFinance();

  if (!carregado) {
    return <div className="grid grid-cols-2 gap-4"><div className="h-36 animate-pulse rounded-[1.75rem] bg-white" /><div className="h-36 animate-pulse rounded-[1.75rem] bg-white" /></div>;
  }

  const cards = [
    { label: "Entrou", value: receitasMes, icon: ArrowDownLeft, tone: "bg-emerald-50 text-emerald-600" },
    { label: "Saiu", value: despesasMes, icon: ArrowUpRight, tone: "bg-rose-50 text-rose-600" },
  ];

  return (
    <section className="grid grid-cols-2 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="rounded-[1.75rem] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)] sm:p-6">
            <div className={`mb-4 inline-flex rounded-2xl p-2.5 ${card.tone}`}><Icon size={20} /></div>
            <p className="text-sm font-medium text-slate-500">{card.label} no mês</p>
            <p className="mt-1 text-lg font-semibold tracking-tight tabular-nums text-slate-900 sm:text-xl">{moeda(card.value)}</p>
          </div>
        );
      })}
      <p className="col-span-2 -mt-1 px-1 text-xs text-slate-500">
        {receitasMes > 0 ? `${Math.round(percentualComprometido)}% das receitas já foram utilizadas.` : "Registre receitas para acompanhar seu ritmo de gastos."}
      </p>
    </section>
  );
}
