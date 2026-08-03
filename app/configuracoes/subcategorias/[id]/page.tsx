"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";

import TransactionFormSubcategory from "@/components/forms/TransactionFormSubcategory";

import { useCategory } from "@/context/CategoryContext";

export default function EditarSubcategoriaPage() {
  const { id } = useParams();

  const { subcategorias } =
    useCategory();

  const subcategoria =
    useMemo(() => {
      return subcategorias.find(
        (s) => s.id === id
      );
    }, [subcategorias, id]);

  if (!subcategoria) {
    return null;
  }

  return (
    <TransactionFormSubcategory
      subcategoria={subcategoria}
    />
  );
}