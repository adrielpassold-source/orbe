import { categorias } from "./categories";

export function getCategoria(id: string) {
  return categorias.find((c) => c.id === id);
}

export function getSubcategoria(id: string) {
  for (const categoria of categorias) {
    const sub = categoria.subcategorias.find(
      (s) => s.id === id
    );

    if (sub) return sub;
  }

  return undefined;
}