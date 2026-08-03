"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import TransactionForm from "@/components/forms/TransactionForm";

export default function NovoLancamento() {
  const router = useRouter();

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

        <TransactionForm />
      </div>
    </main>
  );
}