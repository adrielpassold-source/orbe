import { Payment } from "@/models/Payment";
import { googleRequest } from "@/repositories/base/googleRequest";

export const PaymentRepository = {
  listar() {
    return googleRequest<Payment[]>(
      "pagamentos"
    );
  },

  buscar(id: string) {
    return googleRequest<Payment | undefined>(
      "buscarPagamento",
      { id }
    );
  },

  salvar(pagamento: Payment) {
    return googleRequest<void>(
      "salvarPagamento",
      { pagamento }
    );
  },

  atualizar(
    id: string,
    pagamento: Payment
  ) {
    return googleRequest<void>(
      "atualizarPagamento",
      {
        id,
        pagamento,
      }
    );
  },

  excluir(id: string) {
    return googleRequest<void>(
      "excluirPagamento",
      { id }
    );
  },
};