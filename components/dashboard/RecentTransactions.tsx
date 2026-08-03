"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import TransactionCard from "@/components/history/TransactionCard";
import { useMonthlyFinance } from "@/hooks/useMonthlyFinance";

export default function RecentTransactions() {
  const { carregado, lancamentosMes } = useMonthlyFinance();

  if (!carregado) {
    return <div className="h-72 animate-pulse rounded-[2rem] bg-white/70" />;
  }

  return (
    <section className="rounded-[2rem] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)] sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Movimentações</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">Este mês</h2>
        </div>
        <Link href="/historico" className="inline-flex items-center gap-1 text-sm font-semibold text-[#234E70] hover:opacity-70">
          Ver todas <ArrowRight size={16} />
        </Link>
      </div>

      {lancamentosMes.length === 0 ? (
        <div className="rounded-2xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          Nenhum lançamento neste mês ainda.
        </div>
      ) : (
        <div className="space-y-3">
          {lancamentosMes.slice(0, 4).map((lancamento) => (
            <TransactionCard key={lancamento.id} lancamento={lancamento} compact />
          ))}
        </div>
      )}
    </section>
  );
}
