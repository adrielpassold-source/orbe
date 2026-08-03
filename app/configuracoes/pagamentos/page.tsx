"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil, Plus } from "lucide-react";

import { usePayment } from "@/context/PaymentContext";

export default function PagamentosPage() {
  const router = useRouter();

  const { pagamentos } = usePayment();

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
              Pagamentos
            </h1>

            <p className="text-sm text-slate-500">
              Gerenciar formas de pagamento
            </p>
          </div>

        </div>

        <div className="space-y-3">

          {pagamentos.map((pagamento) => (

            <button
              key={pagamento.id}
              onClick={() =>
                router.push(
                  `/configuracoes/pagamentos/${pagamento.id}`
                )
              }
              className="flex w-full items-center rounded-2xl bg-white p-4 shadow"
            >

              <div
                className="mr-4 h-4 w-4 rounded-full"
                style={{
                  background: pagamento.cor,
                }}
              />

              <div className="flex-1 text-left">

                <p className="font-semibold">
                  {pagamento.nome}
                </p>

                <p className="text-sm text-gray-500">
                  {pagamento.id}
                </p>

              </div>

              <Pencil size={18} />

            </button>

          ))}

        </div>

        <button
          onClick={() =>
            router.push(
              "/configuracoes/pagamentos/nova"
            )
          }
          className="fixed bottom-24 right-8 rounded-full bg-[#234E70] p-4 text-white shadow-lg"
        >
          <Plus size={28} />
        </button>

      </div>
    </main>
  );
}