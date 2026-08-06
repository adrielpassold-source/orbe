"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Landmark,
  Plus,
} from "lucide-react";

import { useMonthlyFinance } from "@/hooks/useMonthlyFinance";
import MonthSelector from "./MonthSelector";

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default function BalanceCard() {
  const {
    carregado,
    erro,
    saldoMes,
    saldoTotal,
  } = useMonthlyFinance();

  if (!carregado) {
    return (
      <div className="h-72 animate-pulse rounded-[2rem] bg-[#234E70]" />
    );
  }

  return (
    <section className="overflow-hidden rounded-[2rem] bg-[#234E70] p-6 text-white shadow-[0_20px_45px_rgba(35,78,112,0.25)] sm:p-8">

      <div className="relative">

        <div className="flex items-start justify-between gap-4">

          <div>

            <p className="text-sm font-medium text-white/70">
              Seu universo financeiro
            </p>

            <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em]">
              Orbe
            </h1>

          </div>

          <div className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
            <Landmark size={24} />
          </div>

        </div>

        <div className="my-8">
          <MonthSelector />
        </div>

        <div>

          <p className="text-sm font-medium text-white/70">
            Resultado do mês
          </p>

          <h2 className="mt-2 text-4xl font-semibold tracking-[-0.04em] tabular-nums sm:text-5xl">
            {moeda(saldoMes)}
          </h2>

        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-white/75">

            Saldo acumulado:

            <span className="ml-2 font-semibold text-white">

              {moeda(saldoTotal)}

            </span>

          </p>

          <Link
            href="/novo"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-white px-4 text-sm font-semibold text-[#234E70] transition hover:bg-white/90"
          >

            <Plus size={17} />

            Novo lançamento

            <ArrowUpRight size={16} />

          </Link>

        </div>

        {erro && (

          <p className="mt-4 text-sm text-amber-100">

            {erro}

          </p>

        )}

      </div>

    </section>
  );
}
