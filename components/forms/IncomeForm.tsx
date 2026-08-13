"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";

import Button from "@/components/ui/button";
import { useFinance } from "@/context/FinanceContext";
import { FinanceRepository } from "@/repositories/financeRepository";
import { Lancamento } from "@/types/finance";

type Props = {
  onCancel: () => void;
};

export default function IncomeForm({ onCancel }: Props) {
  const router = useRouter();
  const { atualizar } = useFinance();

  const [valor, setValor] = useState("");
  const [descricao, setDescricao] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function salvar() {
    const valorNumerico = Number(valor.replace(",", "."));

    if (!Number.isFinite(valorNumerico) || valorNumerico <= 0) {
      alert("Informe um valor maior que zero.");
      return;
    }

    setSalvando(true);

    try {
      const dados: Lancamento = {
        id: uuid(),
        categoriaId: "receitas",
        subcategoriaId: "",
        contaId: "",
        pagamentoId: "",
        descricao: descricao.trim(),
        valor: valorNumerico,
        data: new Date().toISOString(),
      };

      await FinanceRepository.salvar(dados);
      await atualizar();
      router.push("/");
    } catch (error) {
      console.error(error);
      alert("Não foi possível salvar a receita. Tente novamente.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="valor">
          Valor
        </label>
        <input
          id="valor"
          type="number"
          min="0.01"
          step="0.01"
          inputMode="decimal"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="0,00"
          autoFocus
          className="h-14 w-full rounded-2xl border bg-white px-4"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="descricao">
          Descrição <span className="text-slate-400">(opcional)</span>
        </label>
        <input
          id="descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Ex.: pagamento recebido"
          className="h-14 w-full rounded-2xl border bg-white px-4"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={salvando}
          className="h-14 flex-1 rounded-2xl border bg-white disabled:opacity-50"
        >
          Voltar
        </button>

        <Button className="h-14 flex-1" onClick={salvar} disabled={salvando}>
          {salvando ? "Salvando..." : "Salvar receita"}
        </Button>
      </div>
    </div>
  );
}
