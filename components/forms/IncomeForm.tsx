"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";

import Button from "@/components/ui/button";
import { useFinance } from "@/context/FinanceContext";
import { FinanceRepository } from "@/repositories/financeRepository";
import { Lancamento } from "@/types/finance";
import { useMonth } from "@/context/MonthContext";
import { dataDoLancamentoParaInput, dataInicialDoMes } from "@/lib/financialDate";

type Props = {
  onCancel?: () => void;
  lancamento?: Lancamento;
};

export default function IncomeForm({ onCancel, lancamento }: Props) {
  const router = useRouter();
  const { atualizar } = useFinance();
  const { mesSelecionado } = useMonth();

  const [valor, setValor] = useState(lancamento ? String(lancamento.valor) : "");
  const [descricao, setDescricao] = useState(lancamento?.descricao ?? "");
  const [observacao, setObservacao] = useState(lancamento?.observacao ?? "");
  const [data, setData] = useState(() => lancamento ? dataDoLancamentoParaInput(lancamento.data) : dataInicialDoMes(mesSelecionado));
  const [salvando, setSalvando] = useState(false);

  async function salvar() {
    const valorNumerico = Number(valor.replace(",", "."));

    if (!Number.isFinite(valorNumerico) || valorNumerico <= 0) {
      alert("Informe um valor maior que zero.");
      return;
    }

    if (!data) {
      alert("Informe uma data.");
      return;
    }

    setSalvando(true);

    try {

      const dados: Lancamento = {
        id: lancamento?.id ?? uuid(),
        categoriaId: "receitas",
        subcategoriaId: lancamento?.subcategoriaId ?? "",
        contaId: lancamento?.contaId ?? "",
        pagamentoId: lancamento?.pagamentoId ?? "",
        descricao: descricao.trim(),
        observacao: observacao.trim() || undefined,
        valor: valorNumerico,
        data,
      };

      if (lancamento) {
        await FinanceRepository.atualizar(lancamento.id, dados);
      } else {
        await FinanceRepository.salvar(dados);
      }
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
        <label className="mb-2 block text-sm font-medium" htmlFor="data">Data</label>
        <input id="data" type="date" value={data} onChange={(e) => setData(e.target.value)} className="h-14 w-full rounded-2xl border bg-white px-4" />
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

      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="observacao">Observação <span className="text-slate-400">(opcional)</span></label>
        <textarea id="observacao" rows={3} value={observacao} onChange={(e) => setObservacao(e.target.value)} className="w-full resize-none rounded-2xl border bg-white p-4" />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={() => onCancel ? onCancel() : router.back()}
          disabled={salvando}
          className="h-14 flex-1 rounded-2xl border bg-white disabled:opacity-50"
        >
          Voltar
        </button>

        <Button className="h-14 flex-1" onClick={salvar} disabled={salvando}>
          {salvando ? "Salvando..." : lancamento ? "Salvar alterações" : "Salvar receita"}
        </Button>
      </div>
    </div>
  );
}
