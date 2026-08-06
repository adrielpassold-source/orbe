"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  PiggyBank,
  LucideIcon,
} from "lucide-react";

import { useMonthlyFinance } from "@/hooks/useMonthlyFinance";

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

const TONS = {
  emerald: {
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
  rose: {
    bg: "bg-rose-50",
    text: "text-rose-600",
  },
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-600",
  },
  amber: {
    bg: "bg-amber-50",
    text: "text-amber-600",
  },
} as const;

type CardTone = keyof typeof TONS;

type Card = {
  titulo: string;
  valor: number;
  icone: LucideIcon;
  cor: CardTone;
};

export default function SummaryCards() {
  const {
    carregado,
    receitasMes,
    despesasMes,
    saldoMes,
    percentualComprometido,
  } = useMonthlyFinance();

  if (!carregado) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        <div className="h-40 animate-pulse rounded-[1.75rem] bg-white" />
        <div className="h-40 animate-pulse rounded-[1.75rem] bg-white" />
        <div className="h-40 animate-pulse rounded-[1.75rem] bg-white" />
      </div>
    );
  }

  const cards: Card[] = [
    {
      titulo: "Receitas",
      valor: receitasMes,
      icone: ArrowDownLeft,
      cor: "emerald",
    },
    {
      titulo: "Despesas",
      valor: despesasMes,
      icone: ArrowUpRight,
      cor: "rose",
    },
    {
      titulo: "Economia",
      valor: saldoMes,
      icone: PiggyBank,
      cor: saldoMes >= 0 ? "blue" : "amber",
    },
  ];

  return (
    <section>
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icone;
          const cores = TONS[card.cor];

          return (
            <div
              key={card.titulo}
              className="rounded-[1.75rem] border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`mb-5 inline-flex rounded-2xl p-3 ${cores.bg}`}
              >
                <Icon
                  size={22}
                  className={cores.text}
                />
              </div>

              <p className="text-sm font-medium text-slate-500">
                {card.titulo}
              </p>

              <h3
                className={`mt-2 text-2xl font-bold tracking-tight ${cores.text}`}
              >
                {moeda(card.valor)}
              </h3>
            </div>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">
            Comprometimento da renda
          </span>

          <span className="font-semibold text-slate-700">
            {Math.round(percentualComprometido)}%
          </span>
        </div>

        <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all ${
              percentualComprometido < 70
                ? "bg-emerald-500"
                : percentualComprometido < 90
                ? "bg-amber-500"
                : "bg-rose-500"
            }`}
            style={{
              width: `${Math.min(
                percentualComprometido,
                100
              )}%`,
            }}
          />
        </div>

        <p className="mt-3 text-xs text-slate-500">
          {receitasMes > 0
            ? `${Math.round(
                percentualComprometido
              )}% da sua receita já foi utilizada neste mês.`
            : "Cadastre receitas para acompanhar seu orçamento mensal."}
        </p>
      </div>
    </section>
  );
}
