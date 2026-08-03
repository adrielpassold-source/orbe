"use client";

import { usePayment } from "@/context/PaymentContext";

export function usePayments() {
  const { pagamentos } = usePayment();

  function getPagamentos() {
    return pagamentos
      .filter((pagamento) => pagamento.ativo)
      .sort((a, b) => a.ordem - b.ordem);
  }

  return {
    getPagamentos,
  };
}