"use client";

import Link from "next/link";
import { ArrowRight, ReceiptText } from "lucide-react";

import TransactionCard from "@/components/history/TransactionCard";
import { useMonthlyFinance } from "@/hooks/useMonthlyFinance";

export default function RecentTransactions() {
  const {
    carregado,
    lancamentosMes,
  } = useMonthlyFinance();

  if (!carregado) {
    return (
      <div className="h-80 animate-pulse rounded-[2rem] bg-white" />
    );
  }

  return (
    <section className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="rounded-2xl bg-[#234E70]/10 p-3">

            <ReceiptText
              size={22}
              className="text-[#234E70]"
            />

          </div>

          <div>

            <p className="text-sm text-slate-500">
              Movimentações
            </p>

            <h2 className="text-xl font-bold text-slate-900">
              Últimos lançamentos
            </h2>

          </div>

        </div>

        <Link
          href="/historico"
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#234E70] transition hover:bg-slate-100"
        >
          Ver todos
          <ArrowRight size={16} />
        </Link>

      </div>

      {lancamentosMes.length === 0 ? (

        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center">

          <ReceiptText
            size={42}
            className="mx-auto mb-4 text-slate-300"
          />

          <p className="font-medium text-slate-600">
            Nenhum lançamento encontrado.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Cadastre seu primeiro lançamento para começar a acompanhar suas finanças.
          </p>

        </div>

      ) : (

        <div className="space-y-4">

          {lancamentosMes
            .slice()
            .sort(
              (a, b) =>
                new Date(b.data).getTime() -
                new Date(a.data).getTime()
            )
            .slice(0, 5)
            .map((lancamento) => (
              <TransactionCard
                key={lancamento.id}
                lancamento={lancamento}
                compact
              />
            ))}

        </div>

      )}

    </section>
  );
}
