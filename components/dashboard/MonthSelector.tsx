"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useMonth } from "@/context/MonthContext";

export default function MonthSelector() {
  const {
    tituloMes,
    mesAnterior,
    proximoMes,
    mesSelecionado,
  } = useMonth();

  const hoje = new Date();

  const podeAvancar =
    mesSelecionado.getFullYear() < hoje.getFullYear() ||
    (
      mesSelecionado.getFullYear() === hoje.getFullYear() &&
      mesSelecionado.getMonth() < hoje.getMonth()
    );

  return (
    <div className="flex items-center justify-center gap-5">

      <button
        onClick={mesAnterior}
        className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:bg-slate-50"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="min-w-[180px] text-center">

        <p className="text-xs uppercase tracking-widest text-slate-400">
          Período
        </p>

        <h2 className="mt-1 text-lg font-semibold capitalize text-[#234E70]">
          {tituloMes}
        </h2>

      </div>

      <button
        onClick={proximoMes}
        disabled={!podeAvancar}
        className={`flex h-11 w-11 items-center justify-center rounded-2xl border shadow-sm transition ${
          podeAvancar
            ? "border-slate-200 bg-white hover:bg-slate-50"
            : "cursor-not-allowed border-slate-100 bg-slate-100 text-slate-300"
        }`}
      >
        <ChevronRight size={20} />
      </button>

    </div>
  );
}