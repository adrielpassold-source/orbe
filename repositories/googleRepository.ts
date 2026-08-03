import { Lancamento } from "@/types/finance";
import { googleRequest } from "@/repositories/base/googleRequest";

export const GoogleRepository = {
  listar() {
    return googleRequest<Lancamento[]>("listar");
  },

  buscar(id: string) {
    return googleRequest<Lancamento | undefined>(
      "buscar",
      { id }
    );
  },

  salvar(lancamento: Lancamento) {
    return googleRequest<void>(
      "salvar",
      { lancamento }
    );
  },

  atualizar(
    id: string,
    lancamento: Lancamento
  ) {
    return googleRequest<void>(
      "atualizar",
      {
        id,
        lancamento,
      }
    );
  },

  excluir(id: string) {
    return googleRequest<void>(
      "excluir",
      { id }
    );
  },
};