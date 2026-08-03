"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  MoreVertical,
  Pencil,
  Trash2,
} from "lucide-react";

import { FinanceRepository } from "@/repositories/financeRepository";
import { useFinance } from "@/context/FinanceContext";

type Props = {
  id: string;
};

export default function TransactionMenu({
  id,
}: Props) {
  const router = useRouter();

  const { atualizar } = useFinance();

  const [aberto, setAberto] =
    useState(false);

  function editar() {
    router.push(`/editar/${id}`);
  }

  async function excluir() {
    const confirmar = window.confirm(
      "Deseja realmente excluir este lançamento?"
    );

    if (!confirmar) return;

    await FinanceRepository.excluir(id);

    await atualizar();

    setAberto(false);
  }

  return (
    <div className="relative">
      <button
        onClick={() => setAberto(!aberto)}
        className="rounded-xl p-2 hover:bg-slate-100"
      >
        <MoreVertical size={20} />
      </button>

      {aberto && (
        <div className="absolute right-0 top-10 z-20 w-44 rounded-2xl border bg-white shadow-lg">
          <button
            onClick={editar}
            className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-50"
          >
            <Pencil size={18} />
            Editar
          </button>

          <button
            onClick={excluir}
            className="flex w-full items-center gap-3 px-4 py-3 text-left text-red-600 hover:bg-red-50"
          >
            <Trash2 size={18} />
            Excluir
          </button>
        </div>
      )}
    </div>
  );
}