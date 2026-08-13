"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowLeft, ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";

import IncomeForm from "@/components/forms/IncomeForm";
import TransactionForm from "@/components/forms/TransactionForm";

type TipoLancamento = "gasto" | "receita" | null;

export default function NovoLancamento() {
  const router = useRouter();
  const [tipo, setTipo] = useState<TipoLancamento>(null);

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
              Novo lançamento
            </h1>

            <p className="text-sm text-slate-500">
              Adicione uma movimentação financeira
            </p>
          </div>
        </div>

        {!tipo ? (
          <section className="space-y-4">
            <p className="text-sm font-medium text-slate-600">
              O que você quer registrar?
            </p>

            <button
              type="button"
              onClick={() => setTipo("gasto")}
              className="flex w-full items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="rounded-2xl bg-rose-50 p-3 text-rose-600">
                <ArrowUpRight size={24} />
              </span>
              <span>
                <span className="block text-lg font-semibold text-slate-800">Gasto</span>
                <span className="mt-1 block text-sm text-slate-500">
                  Registre uma despesa com categoria e subcategoria.
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTipo("receita")}
              className="flex w-full items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
                <ArrowDownLeft size={24} />
              </span>
              <span>
                <span className="block text-lg font-semibold text-slate-800">Receita recebida</span>
                <span className="mt-1 block text-sm text-slate-500">
                  Informe apenas o valor e, se quiser, uma descrição.
                </span>
              </span>
            </button>
          </section>
        ) : tipo === "gasto" ? (
          <TransactionForm />
        ) : (
          <IncomeForm onCancel={() => setTipo(null)} />
        )}
      </div>
    </main>
  );
}
