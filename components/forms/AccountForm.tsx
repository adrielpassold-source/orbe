"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuid } from "uuid";

import Button from "@/components/ui/button";
import { useAccount } from "@/context/AccountContext";
import { Account } from "@/models/Account";

type Props = {
  conta?: Account;
};

export default function AccountForm({ conta }: Props) {
  const router = useRouter();
  const { contas, salvarConta, atualizarConta, excluirConta } = useAccount();
  const [nome, setNome] = useState(conta?.nome ?? "");
  const [cor, setCor] = useState(conta?.cor ?? "#234E70");
  const [saldoInicial, setSaldoInicial] = useState(conta ? String(conta.saldoInicial) : "0");
  const [ativo, setAtivo] = useState(conta?.ativo ?? true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  async function salvar() {
    const saldo = Number(saldoInicial.replace(",", "."));

    if (!nome.trim()) {
      setErro("Informe um nome para a conta.");
      return;
    }

    if (!Number.isFinite(saldo)) {
      setErro("Informe um saldo inicial válido.");
      return;
    }

    setSalvando(true);
    setErro(null);

    const dados: Account = {
      id: conta?.id ?? uuid(),
      nome: nome.trim(),
      cor,
      icone: conta?.icone ?? "Landmark",
      saldoInicial: saldo,
      ativo,
      ordem: conta?.ordem ?? contas.length + 1,
    };

    try {
      if (conta) {
        await atualizarConta(conta.id, dados);
      } else {
        await salvarConta(dados);
      }

      router.push("/configuracoes/contas");
    } catch (error) {
      console.error(error);
      setErro("Não foi possível salvar esta conta. Tente novamente.");
    } finally {
      setSalvando(false);
    }
  }

  async function excluir() {
    if (!conta || !window.confirm("Deseja excluir esta conta?")) return;

    setSalvando(true);
    setErro(null);

    try {
      await excluirConta(conta.id);
      router.push("/configuracoes/contas");
    } catch (error) {
      console.error(error);
      setErro("Não foi possível excluir esta conta. Tente novamente.");
      setSalvando(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F4F6F8]">
      <div className="mx-auto max-w-xl p-6 sm:p-8">
        <div className="mb-8 mt-4">
          <p className="text-sm font-medium text-slate-500">Patrimônio</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#234E70]">{conta ? "Editar conta" : "Nova conta"}</h1>
        </div>

        <div className="space-y-5 rounded-[2rem] bg-white p-5 shadow-sm sm:p-7">
          <div>
            <label htmlFor="nome-conta" className="mb-2 block text-sm font-medium">Nome</label>
            <input id="nome-conta" value={nome} onChange={(event) => setNome(event.target.value)} placeholder="Ex.: Conta principal" className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-4" />
          </div>

          <div className="grid gap-5 sm:grid-cols-[1fr_8rem]">
            <div>
              <label htmlFor="saldo-inicial" className="mb-2 block text-sm font-medium">Saldo inicial</label>
              <input id="saldo-inicial" inputMode="decimal" value={saldoInicial} onChange={(event) => setSaldoInicial(event.target.value)} className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-4" />
            </div>
            <div>
              <label htmlFor="cor-conta" className="mb-2 block text-sm font-medium">Cor</label>
              <input id="cor-conta" type="color" value={cor} onChange={(event) => setCor(event.target.value)} className="h-14 w-full rounded-2xl border border-slate-200 bg-white p-2" />
            </div>
          </div>

          <label className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-medium">
            <input type="checkbox" checked={ativo} onChange={(event) => setAtivo(event.target.checked)} />
            Conta ativa
          </label>

          {erro && <p role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{erro}</p>}

          <div className="flex flex-wrap gap-3 pt-2">
            {conta && <button type="button" onClick={excluir} disabled={salvando} className="h-14 rounded-2xl bg-rose-500 px-5 text-sm font-semibold text-white disabled:opacity-50">Excluir</button>}
            <button type="button" onClick={() => router.back()} disabled={salvando} className="h-14 flex-1 rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold">Cancelar</button>
            <Button className="h-14 flex-1" onClick={salvar} disabled={salvando}>{salvando ? "Salvando..." : "Salvar"}</Button>
          </div>
        </div>
      </div>
    </main>
  );
}
