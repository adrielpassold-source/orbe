"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";

import TransactionFormCategory from "@/components/forms/TransactionFormCategory";

import { useCategory } from "@/context/CategoryContext";

export default function EditarCategoriaPage() {
  const { id } = useParams();

  const { categorias } = useCategory();

  const categoria = useMemo(() => {
    return categorias.find(
      (c) => c.id === id
    );
  }, [categorias, id]);

  if (!categoria) {
    return null;
  }

  return (
    <TransactionFormCategory
      categoria={categoria}
    />
  );
}