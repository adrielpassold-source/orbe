"use client";

import { useMemo } from "react";

import { useCategory } from "@/context/CategoryContext";
import { useFinance } from "@/context/FinanceContext";
import { useMonth } from "@/context/MonthContext";

import { Lancamento } from "@/types/finance";

function dataFinanceira(valor: string) {
  const dataCurta = /^(\d{4})-(\d{2})-(\d{2})/.exec(valor);

  if (dataCurta) {
    return new Date(
      Number(dataCurta[1]),
      Number(dataCurta[2]) - 1,
      Number(dataCurta[3]),
      12
    );
  }

  return new Date(valor);
}

function valorSeguro(lancamento: Lancamento) {
  const valor = Number(lancamento.valor);
  return Number.isFinite(valor) ? valor : 0;
}

export function useMonthlyFinance() {
  const {
    lancamentos,
    carregado,
    erro,
    atualizando,
    saldo,
  } = useFinance();

  const { categorias } = useCategory();

  const {
    mesSelecionado,
    tituloMes,
    chaveMes,
  } = useMonth();

  return useMemo(() => {

    const ano =
      mesSelecionado.getFullYear();

    const mes =
      mesSelecionado.getMonth();

    const mesAtual =
      lancamentos.filter((lancamento) => {

        const data =
          dataFinanceira(lancamento.data);

        return (
          data.getMonth() === mes &&
          data.getFullYear() === ano
        );

      });

    const receitas =
      mesAtual
        .filter(
          (l) =>
            l.categoriaId ===
            "receitas"
        )
        .reduce(
          (t, l) =>
            t + valorSeguro(l),
          0
        );

    const despesas =
      mesAtual
        .filter(
          (l) =>
            l.categoriaId !==
            "receitas"
        )
        .reduce(
          (t, l) =>
            t + valorSeguro(l),
          0
        );

    const gastosPorCategoria =
      categorias
        .filter(
          (c) =>
            c.id !== "receitas"
        )
        .map((categoria) => ({

          ...categoria,

          total: mesAtual
            .filter(
              (l) =>
                l.categoriaId ===
                categoria.id
            )
            .reduce(
              (t, l) =>
                t +
                valorSeguro(l),
              0
            ),

        }))
        .filter(
          (c) => c.total > 0
        )
        .sort(
          (a, b) =>
            b.total - a.total
        )
        .map((categoria) => ({

          ...categoria,

          percentual:
            despesas > 0
              ? (categoria.total /
                  despesas) *
                100
              : 0,

        }));

    return {

      carregado,

      erro,

      atualizando,

      saldoTotal: saldo,

      lancamentosMes:
        [...mesAtual].sort(
          (a, b) =>
            dataFinanceira(
              b.data
            ).getTime() -
            dataFinanceira(
              a.data
            ).getTime()
        ),

      receitasMes: receitas,

      despesasMes: despesas,

      saldoMes:
        receitas - despesas,

      percentualComprometido:
        receitas > 0
          ? (despesas /
              receitas) *
            100
          : 0,

      gastosPorCategoria,

      tituloMes,

      chaveMes,

    };

  }, [
    atualizando,
    carregado,
    categorias,
    erro,
    lancamentos,
    saldo,
    mesSelecionado,
    tituloMes,
    chaveMes,
  ]);
}
