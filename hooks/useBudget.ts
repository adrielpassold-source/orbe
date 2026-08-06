"use client";

import { useMemo } from "react";

import { useFinance } from "@/context/FinanceContext";
import { useCategory } from "@/context/CategoryContext";
import { useMonth } from "@/context/MonthContext";

export type BudgetItem = {
  id: string;
  nome: string;
  cor: string;
  icone: string;

  gasto: number;
  orcamento: number;
  restante: number;

  percentual: number;

  diasRestantes: number;
  gastoDiarioDisponivel: number;

  excedido: boolean;

  status: "normal" | "atencao" | "critico";
};

export function useBudget() {
  const { lancamentos } = useFinance();
  const { categorias } = useCategory();
  const { mesSelecionado } = useMonth();

  return useMemo(() => {

    const ano = mesSelecionado.getFullYear();
    const mes = mesSelecionado.getMonth();

    const ultimoDia = new Date(
      ano,
      mes + 1,
      0
    ).getDate();

    const hoje = new Date();

    const diasRestantes =

      ano === hoje.getFullYear() &&
      mes === hoje.getMonth()

        ? ultimoDia - hoje.getDate() + 1

        : ultimoDia;

    return categorias
      .filter((categoria) => categoria.ativo)
      .map((categoria) => {

        const gasto = lancamentos

          .filter((l) => {

            const data = new Date(l.data);

            return (

              l.categoriaId === categoria.id &&

              data.getMonth() === mes &&

              data.getFullYear() === ano

            );

          })

          .reduce(
            (t, l) => t + Number(l.valor),
            0
          );

        const orcamento =
          categoria.orcamento || 0;

        const restante =
          orcamento - gasto;

        const percentual =

          orcamento > 0

            ? (gasto / orcamento) * 100

            : 0;

        const gastoDiarioDisponivel =

          restante > 0

            ? restante / diasRestantes

            : 0;

        let status:
          | "normal"
          | "atencao"
          | "critico" = "normal";

        if (percentual >= 90) {

          status = "critico";

        } else if (percentual >= 70) {

          status = "atencao";

        }

        return {

          id: categoria.id,

          nome: categoria.nome,

          cor: categoria.cor,

          icone: categoria.icone,

          gasto,

          orcamento,

          restante,

          percentual,

          diasRestantes,

          gastoDiarioDisponivel,

          excedido: restante < 0,

          status,

        };

      });

  }, [
    categorias,
    lancamentos,
    mesSelecionado,
  ]);
}