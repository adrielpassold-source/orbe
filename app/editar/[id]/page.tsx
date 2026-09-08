"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import TransactionForm from "@/components/forms/TransactionForm";
import IncomeForm from "@/components/forms/IncomeForm";
import { FinanceRepository } from "@/repositories/financeRepository";
import { Lancamento } from "@/types/finance";

export default function EditarLancamento() {
  const router = useRouter();
  const params = useParams();

  const [carregado, setCarregado] = useState(false);
  const [lancamento, setLancamento] = useState<Lancamento>();

  useEffect(() => {
    async function carregar() {
      const resultado = await FinanceRepository.buscar(
        params.id as string
      );

      setLancamento(resultado);
      setCarregado(true);
    }

    carregar();
  }, [params.id]);

  if (!carregado) {
    return (
      <main className="min-h-screen bg-[#F4F6F8] p-6">
        <div className="mx-auto max-w-md text-center pt-20">
          Carregando...
        </div>
      </main>
    );
  }

  if (!lancamento) {
    return (
      <main className="min-h-screen bg-[#F4F6F8] p-6">
        <div className="mx-auto max-w-md">
          <h1 className="text-2xl font-bold text-[#234E70]">
            Lançamento não encontrado
          </h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F6F8]">
      <div className="mx-auto max-w-md p-6">
        <div className="mb-8 mt-8 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="rounded-xl bg-white p-3 shadow"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-[#234E70]">
              Editar lançamento
            </h1>

            <p className="text-sm text-slate-500">
              Atualize as informações
            </p>
          </div>
        </div>

        {lancamento.categoriaId === "receitas" ? (
          <IncomeForm lancamento={lancamento} />
        ) : (
          <TransactionForm lancamento={lancamento} />
        )}
      </div>
    </main>
  );
}
