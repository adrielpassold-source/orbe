import { Subcategory } from "@/models/Subcategory";
import { googleRequest } from "@/repositories/base/googleRequest";

export const SubcategoryRepository = {
  listar() {
    return googleRequest<Subcategory[]>(
      "subcategorias"
    );
  },

  buscar(id: string) {
    return googleRequest<
      Subcategory | undefined
    >(
      "buscarSubcategoria",
      { id }
    );
  },

  salvar(
    subcategoria: Subcategory
  ) {
    return googleRequest<void>(
      "salvarSubcategoria",
      { subcategoria }
    );
  },

  atualizar(
    id: string,
    subcategoria: Subcategory
  ) {
    return googleRequest<void>(
      "atualizarSubcategoria",
      {
        id,
        subcategoria,
      }
    );
  },

  excluir(id: string) {
    return googleRequest<void>(
      "excluirSubcategoria",
      { id }
    );
  },
};