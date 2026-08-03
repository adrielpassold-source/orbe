"use client";

import { useCategory } from "@/context/CategoryContext";

export function useCategories() {
  const { categorias, subcategorias } =
    useCategory();

  function getCategorias() {
    return (categorias ?? [])
      .filter((categoria) => categoria.ativo)
      .sort((a, b) => a.ordem - b.ordem);
  }

  function getSubcategorias(
    categoriaId: string
  ) {
    return (subcategorias ?? [])
      .filter(
        (subcategoria) =>
          subcategoria.ativo &&
          subcategoria.categoriaId === categoriaId
      )
      .sort((a, b) => a.ordem - b.ordem);
  }

  return {
    getCategorias,
    getSubcategorias,
  };
}