"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { Category } from "@/models/Category";
import { Subcategory } from "@/models/Subcategory";
import { CategoryRepository } from "@/repositories/categoryRepository";
import { SubcategoryRepository } from "@/repositories/subcategoryRepository";

type CategoryContextType = {
  carregado: boolean;
  categorias: Category[];
  subcategorias: Subcategory[];
  recarregar: () => Promise<void>;
  salvarCategoria: (categoria: Category) => Promise<void>;
  atualizarCategoria: (id: string, categoria: Category) => Promise<void>;
  excluirCategoria: (id: string) => Promise<void>;
  salvarSubcategoria: (subcategoria: Subcategory) => Promise<void>;
  atualizarSubcategoria: (id: string, subcategoria: Subcategory) => Promise<void>;
  excluirSubcategoria: (id: string) => Promise<void>;
};

const CategoryContext = createContext<CategoryContextType | null>(null);

export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const [categorias, setCategorias] = useState<Category[]>([]);
  const [subcategorias, setSubcategorias] = useState<Subcategory[]>([]);
  const [carregado, setCarregado] = useState(false);

  const recarregar = useCallback(async () => {
    const [cats, subs] = await Promise.all([
      CategoryRepository.listar(),
      SubcategoryRepository.listar(),
    ]);

    setCategorias(Array.isArray(cats) ? cats : []);
    setSubcategorias(Array.isArray(subs) ? subs : []);
    setCarregado(true);
  }, []);

  const salvarCategoria = useCallback(async (categoria: Category) => {
    await CategoryRepository.salvar(categoria);
    await recarregar();
  }, [recarregar]);

  const atualizarCategoria = useCallback(async (id: string, categoria: Category) => {
    await CategoryRepository.atualizar(id, categoria);
    await recarregar();
  }, [recarregar]);

  const excluirCategoria = useCallback(async (id: string) => {
    await CategoryRepository.excluir(id);
    await recarregar();
  }, [recarregar]);

  const salvarSubcategoria = useCallback(async (subcategoria: Subcategory) => {
    await SubcategoryRepository.salvar(subcategoria);
    await recarregar();
  }, [recarregar]);

  const atualizarSubcategoria = useCallback(async (id: string, subcategoria: Subcategory) => {
    await SubcategoryRepository.atualizar(id, subcategoria);
    await recarregar();
  }, [recarregar]);

  const excluirSubcategoria = useCallback(async (id: string) => {
    await SubcategoryRepository.excluir(id);
    await recarregar();
  }, [recarregar]);

  useEffect(() => {
    let ativo = true;

    async function carregarInicial() {
      try {
        const [cats, subs] = await Promise.all([
          CategoryRepository.listar(),
          SubcategoryRepository.listar(),
        ]);

        if (ativo) {
          setCategorias(Array.isArray(cats) ? cats : []);
          setSubcategorias(Array.isArray(subs) ? subs : []);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (ativo) setCarregado(true);
      }
    }

    void carregarInicial();
    return () => {
      ativo = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      carregado,
      categorias,
      subcategorias,
      recarregar,
      salvarCategoria,
      atualizarCategoria,
      excluirCategoria,
      salvarSubcategoria,
      atualizarSubcategoria,
      excluirSubcategoria,
    }),
    [
      atualizarCategoria,
      atualizarSubcategoria,
      carregado,
      categorias,
      excluirCategoria,
      excluirSubcategoria,
      recarregar,
      salvarCategoria,
      salvarSubcategoria,
      subcategorias,
    ]
  );

  return <CategoryContext.Provider value={value}>{children}</CategoryContext.Provider>;
}

export function useCategory() {
  const context = useContext(CategoryContext);

  if (!context) {
    throw new Error("useCategory deve ser usado dentro de CategoryProvider.");
  }

  return context;
}
