"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { FinanceRepository } from "@/repositories/financeRepository";
import { Lancamento } from "@/types/finance";

type FinanceContextType = {
  carregado: boolean;
  atualizando: boolean;
  erro: string | null;
  lancamentos: Lancamento[];
  atualizar: () => Promise<void>;
  saldo: number;
  receitas: number;
  despesas: number;
};

const FinanceContext = createContext<FinanceContextType | null>(null);

function listaSegura(dados: unknown): Lancamento[] {
  return Array.isArray(dados) ? (dados as Lancamento[]) : [];
}

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [carregado, setCarregado] = useState(false);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [lancamentos, setLancamentos] = useState<Lancamento[]>([]);

  const atualizar = useCallback(async () => {
    setAtualizando(true);
    setErro(null);

    try {
      const lista = await FinanceRepository.listar();
      setLancamentos(listaSegura(lista));
    } catch (error) {
      console.error(error);
      setErro("Não foi possível atualizar seus lançamentos agora.");
    } finally {
      setCarregado(true);
      setAtualizando(false);
    }
  }, []);

  useEffect(() => {
    let ativo = true;

    async function carregarInicial() {
      try {
        const lista = await FinanceRepository.listar();
        if (ativo) setLancamentos(listaSegura(lista));
      } catch (error) {
        console.error(error);
        if (ativo) setErro("Não foi possível carregar seus lançamentos.");
      } finally {
        if (ativo) setCarregado(true);
      }
    }

    void carregarInicial();

    return () => {
      ativo = false;
    };
  }, []);

  const receitas = useMemo(
    () =>
      lancamentos
        .filter((lancamento) => lancamento.categoriaId === "receitas")
        .reduce((total, lancamento) => total + Number(lancamento.valor || 0), 0),
    [lancamentos]
  );

  const despesas = useMemo(
    () =>
      lancamentos
        .filter((lancamento) => lancamento.categoriaId !== "receitas")
        .reduce((total, lancamento) => total + Number(lancamento.valor || 0), 0),
    [lancamentos]
  );

  const value = useMemo(
    () => ({
      carregado,
      atualizando,
      erro,
      lancamentos,
      atualizar,
      saldo: receitas - despesas,
      receitas,
      despesas,
    }),
    [atualizando, atualizar, carregado, despesas, erro, lancamentos, receitas]
  );

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error("useFinance deve ser usado dentro de FinanceProvider.");
  }

  return context;
}
