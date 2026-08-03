import { Category } from "@/models/Category";
import { googleRequest } from "@/repositories/base/googleRequest";

export const CategoryRepository = {
  listar() {
    return googleRequest<Category[]>("categorias");
  },

  buscar(id: string) {
    return googleRequest<Category | undefined>(
      "buscarCategoria",
      { id }
    );
  },

  salvar(categoria: Category) {
    return googleRequest<void>(
      "salvarCategoria",
      { categoria }
    );
  },

  atualizar(
    id: string,
    categoria: Category
  ) {
    return googleRequest<void>(
      "atualizarCategoria",
      {
        id,
        categoria,
      }
    );
  },

  excluir(id: string) {
    return googleRequest<void>(
      "excluirCategoria",
      { id }
    );
  },
};