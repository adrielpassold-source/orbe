"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@/components/ui/button";

import { Payment } from "@/models/Payment";
import { usePayment } from "@/context/PaymentContext";

type Props = {
  pagamento?: Payment;
};

export default function TransactionFormPayment({
  pagamento,
}: Props) {
  const router = useRouter();

  const {
    pagamentos,
    salvarPagamento,
    atualizarPagamento,
    excluirPagamento,
  } = usePayment();

  const [nome, setNome] = useState(
    pagamento?.nome ?? ""
  );

  const [cor, setCor] = useState(
    pagamento?.cor ?? "#234E70"
  );

  const [icone, setIcone] = useState(
    pagamento?.icone ?? "wallet"
  );

  const [ativo, setAtivo] = useState(
    pagamento?.ativo ?? true
  );

  async function salvar() {
    if (!nome.trim()) {
      alert("Informe o nome.");
      return;
    }

    const id =
      pagamento?.id ??
      nome
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, "-");

    const dados: Payment = {
      id,
      nome: nome.trim(),
      cor,
      icone,
      ativo,
      ordem:
        pagamento?.ordem ??
        pagamentos.length + 1,
    };

    if (pagamento) {
      await atualizarPagamento(
        pagamento.id,
        dados
      );
    } else {
      await salvarPagamento(dados);
    }

    router.push(
      "/configuracoes/pagamentos"
    );
  }

  async function excluir() {
    if (!pagamento) return;

    if (
      !confirm(
        "Deseja excluir este pagamento?"
      )
    ) {
      return;
    }

    await excluirPagamento(
      pagamento.id
    );

    router.push(
      "/configuracoes/pagamentos"
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F6F8]">
      <div className="mx-auto max-w-md p-6">

        <h1 className="mb-8 mt-8 text-2xl font-bold text-[#234E70]">
          {pagamento
            ? "Editar Pagamento"
            : "Novo Pagamento"}
        </h1>

        <div className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-medium">
              Nome
            </label>

            <input
              value={nome}
              onChange={(e) =>
                setNome(e.target.value)
              }
              className="h-14 w-full rounded-2xl border bg-white px-4"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Cor
            </label>

            <input
              type="color"
              value={cor}
              onChange={(e) =>
                setCor(e.target.value)
              }
              className="h-14 w-full rounded-xl border bg-white p-2"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Ícone
            </label>

            <input
              value={icone}
              onChange={(e) =>
                setIcone(e.target.value)
              }
              className="h-14 w-full rounded-2xl border bg-white px-4"
            />
          </div>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={ativo}
              onChange={(e) =>
                setAtivo(
                  e.target.checked
                )
              }
            />

            Pagamento ativo
          </label>

          <div className="flex gap-4 pt-4">

            {pagamento && (
              <button
                onClick={excluir}
                className="rounded-2xl bg-red-500 px-6 text-white"
              >
                Excluir
              </button>
            )}

            <button
              onClick={() =>
                router.back()
              }
              className="h-14 flex-1 rounded-2xl border bg-white"
            >
              Cancelar
            </button>

            <Button
              className="h-14 flex-1"
              onClick={salvar}
            >
              Salvar
            </Button>

          </div>

        </div>

      </div>
    </main>
  );
}