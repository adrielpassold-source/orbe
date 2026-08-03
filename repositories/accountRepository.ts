import { Account } from "@/models/Account";
import { googleRequest } from "@/repositories/base/googleRequest";

export const AccountRepository = {
  listar() {
    return googleRequest<Account[]>(
      "contas"
    );
  },

  buscar(id: string) {
    return googleRequest<Account | undefined>(
      "buscarConta",
      { id }
    );
  },

  salvar(conta: Account) {
    return googleRequest<void>(
      "salvarConta",
      { conta }
    );
  },

  atualizar(
    id: string,
    conta: Account
  ) {
    return googleRequest<void>(
      "atualizarConta",
      {
        id,
        conta,
      }
    );
  },

  excluir(id: string) {
    return googleRequest<void>(
      "excluirConta",
      { id }
    );
  },
};