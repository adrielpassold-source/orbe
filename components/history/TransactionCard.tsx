"use client";

import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";

import { Lancamento } from "@/types/finance";
import { useCategory } from "@/context/CategoryContext";
import { dataFinanceira } from "@/lib/financialDate";

import TransactionMenu from "./TransactionMenu";

type Props = {
  lancamento: Lancamento;
  compact?: boolean;
};

export default function TransactionCard({
  lancamento,
  compact = false,
}: Props) {
  const { categorias, subcategorias } = useCategory();

  const receita =
    lancamento.categoriaId === "receitas";

  const categoria = categorias.find(
    (item) => item.id === lancamento.categoriaId
  );

  const subcategoria = subcategorias.find(
    (item) => item.id === lancamento.subcategoriaId
  );

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-start justify-between">

        <Link
          href={`/editar/${lancamento.id}`}
          className="flex flex-1 gap-4"
        >

          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
              receita
                ? "bg-emerald-50"
                : "bg-rose-50"
            }`}
          >
            {receita ? (
              <ArrowDownLeft
                className="text-emerald-600"
                size={22}
              />
            ) : (
              <ArrowUpRight
                className="text-rose-600"
                size={22}
              />
            )}
          </div>

          <div className="flex-1">

            <h3 className="font-semibold text-slate-800">
              {lancamento.descricao ||
                categoria?.nome}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {categoria?.nome}

              {subcategoria && (
                <>
                  {" • "}
                  {subcategoria.nome}
                </>
              )}

              {lancamento.parcelaNumero && lancamento.totalParcelas && (
                <>
                  {" • "}
                  Parcela {lancamento.parcelaNumero}/{lancamento.totalParcelas}
                </>
              )}
            </p>

            {!compact && (
              <p className="mt-1 text-xs text-slate-400">
                {dataFinanceira(lancamento.data).toLocaleDateString("pt-BR")}
              </p>
            )}

          </div>

        </Link>

        <div className="ml-4 flex flex-col items-end">

          <span
            className={`mb-3 text-lg font-bold ${
              receita
                ? "text-emerald-600"
                : "text-rose-600"
            }`}
          >
            {receita ? "+" : "-"}
            {lancamento.valor.toLocaleString(
              "pt-BR",
              {
                style: "currency",
                currency: "BRL",
              }
            )}
          </span>

          <TransactionMenu
            id={lancamento.id}
          />

        </div>

      </div>
    </div>
  );
}
