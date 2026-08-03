"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { Payment } from "@/models/Payment";
import { PaymentRepository } from "@/repositories/paymentRepository";

type PaymentContextType = {
  carregado: boolean;
  pagamentos: Payment[];
  recarregar: () => Promise<void>;
  salvarPagamento: (pagamento: Payment) => Promise<void>;
  atualizarPagamento: (id: string, pagamento: Payment) => Promise<void>;
  excluirPagamento: (id: string) => Promise<void>;
};

const PaymentContext = createContext<PaymentContextType | null>(null);

export function PaymentProvider({ children }: { children: React.ReactNode }) {
  const [pagamentos, setPagamentos] = useState<Payment[]>([]);
  const [carregado, setCarregado] = useState(false);

  const recarregar = useCallback(async () => {
    const lista = await PaymentRepository.listar();
    setPagamentos(Array.isArray(lista) ? lista : []);
    setCarregado(true);
  }, []);

  const salvarPagamento = useCallback(
    async (pagamento: Payment) => {
      await PaymentRepository.salvar(pagamento);
      await recarregar();
    },
    [recarregar]
  );

  const atualizarPagamento = useCallback(
    async (id: string, pagamento: Payment) => {
      await PaymentRepository.atualizar(id, pagamento);
      await recarregar();
    }, [recarregar]
  );

  const excluirPagamento = useCallback(
    async (id: string) => {
      await PaymentRepository.excluir(id);
      await recarregar();
    },
    [recarregar]
  );

  useEffect(() => {
    let ativo = true;

    async function carregarInicial() {
      try {
        const lista = await PaymentRepository.listar();
        if (ativo) setPagamentos(Array.isArray(lista) ? lista : []);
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
    () => ({ carregado, pagamentos, recarregar, salvarPagamento, atualizarPagamento, excluirPagamento }),
    [atualizarPagamento, carregado, excluirPagamento, pagamentos, recarregar, salvarPagamento]
  );

  return <PaymentContext.Provider value={value}>{children}</PaymentContext.Provider>;
}

export function usePayment() {
  const context = useContext(PaymentContext);

  if (!context) {
    throw new Error("usePayment deve ser usado dentro de PaymentProvider.");
  }

  return context;
}
