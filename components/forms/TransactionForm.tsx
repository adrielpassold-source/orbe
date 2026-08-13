"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";

import Button from "@/components/ui/button";

import { useFinance } from "@/context/FinanceContext";
import { FinanceRepository } from "@/repositories/financeRepository";

import { Lancamento } from "@/types/finance";

import { useTransactionData } from "@/hooks/useTransactionData";

type Props = {
  lancamento?: Lancamento;
};

export default function TransactionForm({
  lancamento,
}: Props) {
  const router = useRouter();

  const { atualizar } = useFinance();

  const {
    categorias,
    getSubcategorias,
    contas,
    pagamentos,
  } = useTransactionData();

  const [categoriaId, setCategoriaId] =
    useState(
      lancamento?.categoriaId ?? ""
    );

  const [subcategoriaId, setSubcategoriaId] =
    useState(
      lancamento?.subcategoriaId ?? ""
    );

  const [contaId, setContaId] =
    useState(
      lancamento?.contaId ?? ""
    );

  const [pagamentoId, setPagamentoId] =
    useState(
      lancamento?.pagamentoId ?? ""
    );

  const [valor, setValor] =
    useState(
      lancamento
        ? String(lancamento.valor)
        : ""
    );

  const [descricao, setDescricao] =
    useState(
      lancamento?.descricao ?? ""
    );

  const [observacao, setObservacao] =
    useState(
      lancamento?.observacao ?? ""
    );

  const subcategorias = useMemo(() => {
    if (!categoriaId) return [];

    return getSubcategorias(
      categoriaId
    );
  }, [
    categoriaId,
    getSubcategorias,
  ]);

  async function salvar() {
    if (
      !categoriaId ||
      !subcategoriaId ||
      !contaId ||
      !pagamentoId ||
      !valor
    ) {
      alert(
        "Preencha todos os campos obrigatórios."
      );

      return;
    }

    const dados: Lancamento = {
      id:
        lancamento?.id ??
        uuid(),

      categoriaId,

      subcategoriaId,

      contaId,

      pagamentoId,

      cartaoId:
        lancamento?.cartaoId,

      descricao,

      observacao,

      valor: Number(
        valor.replace(",", ".")
      ),

      data:
        lancamento?.data ??
        new Date().toISOString(),
    };

    if (lancamento) {

      await FinanceRepository.atualizar(
        lancamento.id,
        dados
      );

    } else {

      await FinanceRepository.salvar(
        dados
      );

    }

    await atualizar();

    router.push("/");
  }
    return (
    <div className="space-y-5">

      <div>
        <label className="mb-2 block text-sm font-medium">
          Categoria
        </label>

        <select
          value={categoriaId}
          onChange={(e) => {
            setCategoriaId(e.target.value);
            setSubcategoriaId("");
          }}
          className="h-14 w-full rounded-2xl border bg-white px-4"
        >
          <option value="">
            Selecione...
          </option>

          {categorias
            .filter((categoria) => categoria.id !== "receitas")
            .map((categoria) => (
            <option
              key={categoria.id}
              value={categoria.id}
            >
              {categoria.nome}
            </option>
            ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Subcategoria
        </label>

        <select
          value={subcategoriaId}
          onChange={(e) =>
            setSubcategoriaId(e.target.value)
          }
          className="h-14 w-full rounded-2xl border bg-white px-4"
        >
          <option value="">
            Selecione...
          </option>

          {subcategorias.map((sub) => (
            <option
              key={sub.id}
              value={sub.id}
            >
              {sub.nome}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Conta
        </label>

        <select
          value={contaId}
          onChange={(e) =>
            setContaId(e.target.value)
          }
          className="h-14 w-full rounded-2xl border bg-white px-4"
        >
          <option value="">
            Selecione...
          </option>

          {contas
            .filter((c) => c.ativo)
            .sort((a, b) => a.ordem - b.ordem)
            .map((conta) => (
              <option
                key={conta.id}
                value={conta.id}
              >
                {conta.nome}
              </option>
            ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Forma de pagamento
        </label>

        <select
          value={pagamentoId}
          onChange={(e) =>
            setPagamentoId(
              e.target.value
            )
          }
          className="h-14 w-full rounded-2xl border bg-white px-4"
        >
          <option value="">
            Selecione...
          </option>

          {pagamentos
            .filter((p) => p.ativo)
            .sort((a, b) => a.ordem - b.ordem)
            .map((pagamento) => (
              <option
                key={pagamento.id}
                value={pagamento.id}
              >
                {pagamento.nome}
              </option>
            ))}
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Valor
        </label>

        <input
          type="number"
          step="0.01"
          value={valor}
          onChange={(e) =>
            setValor(e.target.value)
          }
          className="h-14 w-full rounded-2xl border bg-white px-4"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Descrição
        </label>

        <input
          value={descricao}
          onChange={(e) =>
            setDescricao(e.target.value)
          }
          className="h-14 w-full rounded-2xl border bg-white px-4"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Observação
        </label>

        <textarea
          rows={3}
          value={observacao}
          onChange={(e) =>
            setObservacao(
              e.target.value
            )
          }
          className="w-full resize-none rounded-2xl border bg-white p-4"
        />
      </div>

      <div className="flex gap-4 pt-4">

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
          {lancamento
            ? "Salvar alterações"
            : "Salvar"}
        </Button>

      </div>

    </div>
  );
}
