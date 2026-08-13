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

  receitasMes: number;
  despesasMes: number;
  saldoMes: number;

  ultimosLancamentos: Lancamento[];
};

const FinanceContext =
  createContext<FinanceContextType | null>(null);

function listaSegura(
  dados: unknown
): Lancamento[] {
  return Array.isArray(dados)
    ? (dados as Lancamento[])
    : [];
}

export function FinanceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [carregado, setCarregado] =
    useState(false);

  const [atualizando, setAtualizando] =
    useState(false);

  const [erro, setErro] =
    useState<string | null>(null);

  const [lancamentos, setLancamentos] =
    useState<Lancamento[]>([]);

  const atualizar = useCallback(async () => {
    setAtualizando(true);
    setErro(null);

    try {
      const lista =
        await FinanceRepository.listar();

      setLancamentos(
        listaSegura(lista)
      );
    } catch (error) {
      console.error(error);

      setErro(
        "Não foi possível atualizar seus lançamentos."
      );
    } finally {
      setCarregado(true);
      setAtualizando(false);
    }
  }, []);

  useEffect(() => {
    let ativo = true;

    async function carregarInicial() {
      try {
        const lista =
          await FinanceRepository.listar();

        if (ativo) {
          setLancamentos(
            listaSegura(lista)
          );
        }
      } catch (error) {
        console.error(error);

        if (ativo) {
          setErro(
            "Não foi possível carregar seus lançamentos."
          );
        }
      } finally {
        if (ativo) {
          setCarregado(true);
        }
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
        .filter(
          (l) =>
            l.categoriaId ===
            "receitas"
        )
        .reduce(
          (t, l) =>
            t + Number(l.valor || 0),
          0
        ),
    [lancamentos]
  );

  const despesas = useMemo(
    () =>
      lancamentos
        .filter(
          (l) =>
            l.categoriaId !==
            "receitas"
        )
        .reduce(
          (t, l) =>
            t + Number(l.valor || 0),
          0
        ),
    [lancamentos]
  );

  const lancamentosMes = useMemo(
    () => {
      const hoje = new Date();

      return lancamentos.filter((l) => {
        const data = new Date(l.data);

        return (
          data.getMonth() ===
            hoje.getMonth() &&
          data.getFullYear() ===
            hoje.getFullYear()
        );
      });
    },
    [lancamentos]
  );

  const receitasMes = useMemo(
    () =>
      lancamentosMes
        .filter(
          (l) =>
            l.categoriaId ===
            "receitas"
        )
        .reduce(
          (t, l) =>
            t + Number(l.valor),
          0
        ),
    [lancamentosMes]
  );

  const despesasMes = useMemo(
    () =>
      lancamentosMes
        .filter(
          (l) =>
            l.categoriaId !==
            "receitas"
        )
        .reduce(
          (t, l) =>
            t + Number(l.valor),
          0
        ),
    [lancamentosMes]
  );

  const ultimosLancamentos =
    useMemo(
      () =>
        [...lancamentos]
          .sort(
            (a, b) =>
              new Date(
                b.data
              ).getTime() -
              new Date(
                a.data
              ).getTime()
          )
          .slice(0, 5),
      [lancamentos]
    );

  const value = useMemo(
    () => ({
      carregado,
      atualizando,
      erro,

      lancamentos,

      atualizar,

      saldo:
        receitas - despesas,

      receitas,
      despesas,

      receitasMes,
      despesasMes,

      saldoMes:
        receitasMes -
        despesasMes,

      ultimosLancamentos,
    }),
    [
      carregado,
      atualizando,
      erro,
      lancamentos,
      atualizar,

      receitas,
      despesas,

      receitasMes,
      despesasMes,

      ultimosLancamentos,
    ]
  );

  return (
    <FinanceContext.Provider
      value={value}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context =
    useContext(FinanceContext);

  if (!context) {
    throw new Error(
      "useFinance deve ser usado dentro de FinanceProvider."
    );
  }

  return context;
}
