"use client";

import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";

import { Lancamento } from "@/types/finance";
import { useCategory } from "@/context/CategoryContext";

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
  const receita = lancamento.categoriaId === "receitas";
  const categoria = categorias.find((item) => item.id === lancamento.categoriaId);
  const subcategoria = subcategorias.find((item) => item.id === lancamento.subcategoriaId);

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <Link
          href={`/editar/${lancamento.id}`}
          className="flex flex-1 gap-4"
        >
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
              receita
                ? "bg-green-100"
                : "bg-red-100"
            }`}
          >
            {receita ? (
              <ArrowDownLeft className="text-green-600" />
            ) : (
              <ArrowUpRight className="text-red-600" />
            )}
          </div>

          <div>
            <h3 className="font-semibold">
              {categoria?.icone ? `${categoria.icone} ` : ""}
              {lancamento.descricao || categoria?.nome}
            </h3>

            <p className="text-sm text-gray-500">
              {subcategoria?.nome}
            </p>

            {!compact && (
              <p className="mt-1 text-xs text-gray-400">
                {new Date(lancamento.data).toLocaleDateString("pt-BR")}
              </p>
            )}
          </div>
        </Link>

        <div className="ml-4 flex flex-col items-end">
          <span
            className={`mb-2 font-bold ${
              receita
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {receita ? "+" : "-"}
            {lancamento.valor.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </span>

          <TransactionMenu id={lancamento.id} />
        </div>
      </div>
    </div>
  );
}
