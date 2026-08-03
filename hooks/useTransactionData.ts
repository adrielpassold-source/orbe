"use client";

import { useCallback, useMemo } from "react";

import { useAccount } from "@/context/AccountContext";
import { useCategory } from "@/context/CategoryContext";
import { usePayment } from "@/context/PaymentContext";

export function useTransactionData() {
  const { categorias, subcategorias } = useCategory();
  const { pagamentos } = usePayment();
  const { contas } = useAccount();

  const categoriasAtivas = useMemo(
    () => [...categorias].filter((categoria) => categoria.ativo).sort((a, b) => a.ordem - b.ordem),
    [categorias]
  );

  const contasAtivas = useMemo(
    () => [...contas].filter((conta) => conta.ativo).sort((a, b) => a.ordem - b.ordem),
    [contas]
  );

  const pagamentosAtivos = useMemo(
    () => [...pagamentos].filter((pagamento) => pagamento.ativo).sort((a, b) => a.ordem - b.ordem),
    [pagamentos]
  );

  const getSubcategorias = useCallback(
    (categoriaId: string) =>
      [...subcategorias]
        .filter((subcategoria) => subcategoria.ativo && subcategoria.categoriaId === categoriaId)
        .sort((a, b) => a.ordem - b.ordem),
    [subcategorias]
  );

  return {
    categorias: categoriasAtivas,
    getSubcategorias,
    contas: contasAtivas,
    pagamentos: pagamentosAtivos,
  };
}
