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
    <div className="flex items-center justify-center gap-4">

      <button
        onClick={mesAnterior}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
      >
        <ChevronLeft
          size={20}
          className="text-white"
        />
      </button>

      <div className="min-w-[180px] text-center">

        <p className="text-xs uppercase tracking-widest text-white/60">
          Período
        </p>

        <h2 className="mt-1 text-lg font-semibold capitalize text-white">
          {tituloMes}
        </h2>

      </div>

      <button
        onClick={proximoMes}
        disabled={!podeAvancar}
        className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
          podeAvancar
            ? "bg-white/15 hover:bg-white/25"
            : "bg-white/5 cursor-not-allowed"
        }`}
      >
        <ChevronRight
          size={20}
          className={
            podeAvancar
              ? "text-white"
              : "text-white/30"
          }
        />
      </button>

    </div>
  );
}