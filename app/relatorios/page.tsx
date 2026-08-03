"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, TrendingDown, TrendingUp, WalletCards } from "lucide-react";

import { useMonthlyFinance } from "@/hooks/useMonthlyFinance";

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function RelatoriosPage() {
  const router = useRouter();
  const { carregado, despesasMes, gastosPorCategoria, receitasMes, saldoMes, tituloMes } = useMonthlyFinance();

  if (!carregado) {
    return <main className="mx-auto min-h-screen max-w-4xl px-5 pt-10 sm:px-8"><div className="h-72 animate-pulse rounded-[2rem] bg-white" /></main>;
  }

  const indicadores = [
    { label: "Receitas", valor: receitasMes, icon: TrendingUp, cor: "text-emerald-600 bg-emerald-50" },
    { label: "Despesas", valor: despesasMes, icon: TrendingDown, cor: "text-rose-600 bg-rose-50" },
    { label: "Resultado", valor: saldoMes, icon: WalletCards, cor: "text-[#234E70] bg-[#E8F0F7]" },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-5 pb-12 pt-8 sm:px-8 sm:pt-12">
      <header className="mb-8 flex items-center gap-4 sm:mb-10">
        <button type="button" aria-label="Voltar" onClick={() => router.back()} className="rounded-2xl bg-white p-3 shadow-sm transition hover:bg-slate-50"><ArrowLeft size={20} /></button>
        <div>
          <p className="text-sm font-medium text-slate-500">Visão de {tituloMes}</p>
          <h1 className="text-2xl font-semibold tracking-tight text-[#234E70] sm:text-3xl">Análise mensal</h1>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        {indicadores.map((indicador) => {
          const Icon = indicador.icon;
          return (
            <div key={indicador.label} className="rounded-[1.75rem] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
              <div className={`mb-5 inline-flex rounded-2xl p-2.5 ${indicador.cor}`}><Icon size={20} /></div>
              <p className="text-sm font-medium text-slate-500">{indicador.label}</p>
              <p className="mt-1 text-xl font-semibold tracking-tight tabular-nums text-slate-900">{moeda(indicador.valor)}</p>
            </div>
          );
        })}
      </section>

      <section className="mt-5 rounded-[2rem] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)] sm:mt-6 sm:p-7">
        <div className="mb-7">
          <p className="text-sm font-medium text-slate-500">Composição das despesas</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">O que mais pesou no mês</h2>
        </div>

        {gastosPorCategoria.length === 0 ? (
          <p className="rounded-2xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">Quando você registrar despesas, esta leitura ficará disponível.</p>
        ) : (
          <div className="space-y-5">
            {gastosPorCategoria.map((categoria) => (
              <div key={categoria.id}>
                <div className="mb-2 flex justify-between gap-4 text-sm">
                  <span className="font-medium text-slate-700">{categoria.icone ? `${categoria.icone} ` : ""}{categoria.nome}</span>
                  <span className="font-semibold tabular-nums text-slate-900">{moeda(categoria.total)}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full" style={{ width: `${Math.max(categoria.percentual, 3)}%`, backgroundColor: categoria.cor }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
