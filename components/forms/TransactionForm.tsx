"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";

import Button from "@/components/ui/button";
import { useFinance } from "@/context/FinanceContext";
import { useMonth } from "@/context/MonthContext";
import { useTransactionData } from "@/hooks/useTransactionData";
import { adicionarMeses, dataDoLancamentoParaInput, dataInicialDoMes } from "@/lib/financialDate";
import { dividirEmParcelas } from "@/lib/installments";
import { FinanceRepository } from "@/repositories/financeRepository";
import { Lancamento } from "@/types/finance";

type Props = { lancamento?: Lancamento };

function ehCartaoDeCredito(nome: string) {
  return /cart[aã]o|cr[eé]dito/i.test(nome);
}

export default function TransactionForm({ lancamento }: Props) {
  const router = useRouter();
  const { atualizar } = useFinance();
  const { mesSelecionado } = useMonth();
  const { categorias, getSubcategorias, contas, pagamentos } = useTransactionData();
  const [categoriaId, setCategoriaId] = useState(lancamento?.categoriaId ?? "");
  const [subcategoriaId, setSubcategoriaId] = useState(lancamento?.subcategoriaId ?? "");
  const [contaId, setContaId] = useState(lancamento?.contaId ?? "");
  const [pagamentoId, setPagamentoId] = useState(lancamento?.pagamentoId ?? "");
  const [valor, setValor] = useState(lancamento ? String(lancamento.valor) : "");
  const [descricao, setDescricao] = useState(lancamento?.descricao ?? "");
  const [observacao, setObservacao] = useState(lancamento?.observacao ?? "");
  const [data, setData] = useState(() => lancamento ? dataDoLancamentoParaInput(lancamento.data) : dataInicialDoMes(mesSelecionado));
  const [parcelas, setParcelas] = useState(1);
  const [compraId] = useState(() => lancamento?.compraId ?? uuid());
  const [salvando, setSalvando] = useState(false);

  const subcategorias = useMemo(() => categoriaId ? getSubcategorias(categoriaId) : [], [categoriaId, getSubcategorias]);
  const pagamentoSelecionado = pagamentos.find((pagamento) => pagamento.id === pagamentoId);
  const permiteParcelamento = !lancamento && ehCartaoDeCredito(pagamentoSelecionado?.nome ?? "");

  async function salvar() {
    const valorNumerico = Number(valor.replace(",", "."));
    if (!categoriaId || !subcategoriaId || !contaId || !pagamentoId || !data || !descricao.trim()) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }
    if (!Number.isFinite(valorNumerico) || valorNumerico <= 0) {
      alert("Informe um valor maior que zero.");
      return;
    }
    setSalvando(true);
    try {
      if (lancamento) {
        await FinanceRepository.atualizar(lancamento.id, { ...lancamento, categoriaId, subcategoriaId, contaId, pagamentoId, descricao: descricao.trim(), observacao: observacao.trim() || undefined, valor: valorNumerico, data });
      } else if (permiteParcelamento && parcelas > 1) {
        const valoresDasParcelas = dividirEmParcelas(valorNumerico, parcelas);
        const existentes = await FinanceRepository.listar();
        const parcelasExistentes = new Set(existentes.filter((item) => item.compraId === compraId).map((item) => item.parcelaNumero));
        for (const [indice, valorParcela] of valoresDasParcelas.entries()) {
          const parcelaNumero = indice + 1;
          if (parcelasExistentes.has(parcelaNumero)) continue;
          await FinanceRepository.salvar({
            id: uuid(), categoriaId, subcategoriaId, contaId, pagamentoId,
            descricao: `${descricao.trim()} — Parcela ${parcelaNumero}/${parcelas}`,
            observacao: observacao.trim() || undefined, valor: valorParcela,
            data: adicionarMeses(data, indice), compraId, parcelaNumero, totalParcelas: parcelas,
          });
        }
      } else {
        await FinanceRepository.salvar({ id: uuid(), categoriaId, subcategoriaId, contaId, pagamentoId, descricao: descricao.trim(), observacao: observacao.trim() || undefined, valor: valorNumerico, data });
      }
      await atualizar();
      router.push("/");
    } catch (error) {
      console.error(error);
      alert("Não foi possível salvar o lançamento. Nenhuma parcela já salva será duplicada ao tentar novamente nesta mesma tela.");
    } finally {
      setSalvando(false);
    }
  }

  return <div className="space-y-5">
    <CampoSelect id="categoria" label="Categoria" value={categoriaId} onChange={(value) => { setCategoriaId(value); setSubcategoriaId(""); }} opcoes={categorias.filter((categoria) => categoria.id !== "receitas").map((categoria) => ({ id: categoria.id, nome: categoria.nome }))} />
    <CampoSelect id="subcategoria" label="Subcategoria" value={subcategoriaId} onChange={setSubcategoriaId} opcoes={subcategorias.map((subcategoria) => ({ id: subcategoria.id, nome: subcategoria.nome }))} />
    <CampoSelect id="conta" label="Conta" value={contaId} onChange={setContaId} opcoes={contas.map((conta) => ({ id: conta.id, nome: conta.nome }))} />
    <CampoSelect id="pagamento" label="Forma de pagamento" value={pagamentoId} onChange={(value) => { setPagamentoId(value); setParcelas(1); }} opcoes={pagamentos.map((pagamento) => ({ id: pagamento.id, nome: pagamento.nome }))} />
    <div className="grid gap-5 sm:grid-cols-2">
      <div><label className="mb-2 block text-sm font-medium" htmlFor="valor">Valor total</label><input id="valor" type="number" min="0.01" step="0.01" inputMode="decimal" value={valor} onChange={(event) => setValor(event.target.value)} className="h-14 w-full rounded-2xl border bg-white px-4" /></div>
      <div><label className="mb-2 block text-sm font-medium" htmlFor="data">Data</label><input id="data" type="date" value={data} onChange={(event) => setData(event.target.value)} className="h-14 w-full rounded-2xl border bg-white px-4" /></div>
    </div>
    {permiteParcelamento && <div><label className="mb-2 block text-sm font-medium" htmlFor="parcelas">Parcelas</label><select id="parcelas" value={parcelas} onChange={(event) => setParcelas(Number(event.target.value))} className="h-14 w-full rounded-2xl border bg-white px-4">{Array.from({ length: 12 }, (_, indice) => indice + 1).map((quantidade) => <option key={quantidade} value={quantidade}>{quantidade}x</option>)}</select>{parcelas > 1 && <p className="mt-2 text-sm text-slate-500">As parcelas serão distribuídas mensalmente a partir da data escolhida.</p>}</div>}
    {lancamento?.compraId && <p className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600">Esta é a parcela {lancamento.parcelaNumero}/{lancamento.totalParcelas}. Salvar altera apenas esta parcela.</p>}
    <div><label className="mb-2 block text-sm font-medium" htmlFor="descricao">Descrição</label><input id="descricao" value={descricao} onChange={(event) => setDescricao(event.target.value)} className="h-14 w-full rounded-2xl border bg-white px-4" /></div>
    <div><label className="mb-2 block text-sm font-medium" htmlFor="observacao">Observação <span className="text-slate-400">(opcional)</span></label><textarea id="observacao" rows={3} value={observacao} onChange={(event) => setObservacao(event.target.value)} className="w-full resize-none rounded-2xl border bg-white p-4" /></div>
    <div className="flex gap-4 pt-4"><button type="button" onClick={() => router.back()} disabled={salvando} className="h-14 flex-1 rounded-2xl border bg-white disabled:opacity-50">Cancelar</button><Button className="h-14 flex-1" onClick={salvar} disabled={salvando}>{salvando ? "Salvando..." : lancamento ? "Salvar alterações" : "Salvar"}</Button></div>
  </div>;
}

function CampoSelect({ id, label, value, onChange, opcoes }: { id: string; label: string; value: string; onChange: (value: string) => void; opcoes: { id: string; nome: string }[] }) {
  return <div><label className="mb-2 block text-sm font-medium" htmlFor={id}>{label}</label><select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="h-14 w-full rounded-2xl border bg-white px-4"><option value="">Selecione...</option>{opcoes.map((opcao) => <option key={opcao.id} value={opcao.id}>{opcao.nome}</option>)}</select></div>;
}
