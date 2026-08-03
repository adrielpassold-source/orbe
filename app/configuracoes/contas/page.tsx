"use client";

import { ArrowLeft, ChevronRight, Landmark, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

import { useAccount } from "@/context/AccountContext";

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function ContasPage() {
  const router = useRouter();
  const { carregado, contas } = useAccount();

  return (
    <main className="min-h-screen bg-[#F4F6F8]">
      <div className="mx-auto max-w-3xl p-6 sm:p-8">
        <header className="mb-8 mt-2 flex items-center gap-4">
          <button type="button" aria-label="Voltar" onClick={() => router.back()} className="rounded-2xl bg-white p-3 shadow-sm"><ArrowLeft size={20} /></button>
          <div><p className="text-sm font-medium text-slate-500">Configurações</p><h1 className="text-2xl font-semibold tracking-tight text-[#234E70]">Contas</h1></div>
        </header>

        {!carregado ? (
          <div className="h-36 animate-pulse rounded-[2rem] bg-white" />
        ) : contas.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-8 text-center shadow-sm"><Landmark className="mx-auto mb-4 text-[#234E70]" size={30} /><h2 className="text-lg font-semibold">Sua primeira conta começa aqui</h2><p className="mt-2 text-sm text-slate-500">Cadastre onde você guarda seu dinheiro para registrar lançamentos.</p></div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {[...contas].sort((a, b) => a.ordem - b.ordem).map((conta) => (
              <button type="button" key={conta.id} onClick={() => router.push(`/configuracoes/contas/${encodeURIComponent(conta.id)}`)} className="flex items-center gap-4 rounded-[1.75rem] bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="h-11 w-11 rounded-2xl" style={{ backgroundColor: conta.cor }} />
                <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{conta.nome}</span><span className="mt-1 block text-sm text-slate-500">Saldo inicial: {moeda(conta.saldoInicial)}</span></span>
                <ChevronRight size={18} className="text-slate-400" />
              </button>
            ))}
          </div>
        )}

        <button type="button" aria-label="Adicionar conta" onClick={() => router.push("/configuracoes/contas/nova")} className="fixed bottom-24 right-6 inline-flex items-center gap-2 rounded-full bg-[#234E70] px-5 py-4 text-sm font-semibold text-white shadow-lg sm:right-10"><Plus size={20} /> Nova conta</button>
      </div>
    </main>
  );
}
