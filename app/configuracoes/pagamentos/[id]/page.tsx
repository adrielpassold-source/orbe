"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";

import TransactionFormPayment from "@/components/forms/TransactionFormPayment";

import { usePayment } from "@/context/PaymentContext";

export default function EditarPagamentoPage() {
  const { id } = useParams();

  const { pagamentos } =
    usePayment();

  const pagamento =
    useMemo(() => {
      return pagamentos.find(
        (p) => p.id === id
      );
    }, [pagamentos, id]);

  if (!pagamento) {
    return null;
  }

  return (
    <TransactionFormPayment
      pagamento={pagamento}
    />
  );
}