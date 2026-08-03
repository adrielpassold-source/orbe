"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { Account } from "@/models/Account";
import { AccountRepository } from "@/repositories/accountRepository";

type AccountContextType = {
  carregado: boolean;
  contas: Account[];
  recarregar: () => Promise<void>;
  salvarConta: (conta: Account) => Promise<void>;
  atualizarConta: (id: string, conta: Account) => Promise<void>;
  excluirConta: (id: string) => Promise<void>;
};

const AccountContext = createContext<AccountContextType | null>(null);

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [contas, setContas] = useState<Account[]>([]);
  const [carregado, setCarregado] = useState(false);

  const recarregar = useCallback(async () => {
    const lista = await AccountRepository.listar();
    setContas(Array.isArray(lista) ? lista : []);
    setCarregado(true);
  }, []);

  const salvarConta = useCallback(
    async (conta: Account) => {
      await AccountRepository.salvar(conta);
      await recarregar();
    },
    [recarregar]
  );

  const atualizarConta = useCallback(
    async (id: string, conta: Account) => {
      await AccountRepository.atualizar(id, conta);
      await recarregar();
    },
    [recarregar]
  );

  const excluirConta = useCallback(
    async (id: string) => {
      await AccountRepository.excluir(id);
      await recarregar();
    },
    [recarregar]
  );

  useEffect(() => {
    let ativo = true;

    async function carregarInicial() {
      try {
        const lista = await AccountRepository.listar();
        if (ativo) setContas(Array.isArray(lista) ? lista : []);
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
    () => ({ carregado, contas, recarregar, salvarConta, atualizarConta, excluirConta }),
    [atualizarConta, carregado, contas, excluirConta, recarregar, salvarConta]
  );

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const context = useContext(AccountContext);

  if (!context) {
    throw new Error("useAccount deve ser usado dentro de AccountProvider.");
  }

  return context;
}
