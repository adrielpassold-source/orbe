"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";

import AccountForm from "@/components/forms/AccountForm";
import { useAccount } from "@/context/AccountContext";

export default function EditarContaPage() {
  const { id } = useParams<{ id: string }>();
  const { carregado, contas } = useAccount();
  const conta = useMemo(() => contas.find((item) => item.id === id), [contas, id]);

  if (!carregado) return <main className="min-h-screen bg-[#F4F6F8]" />;
  if (!conta) return <main className="min-h-screen bg-[#F4F6F8] p-8 text-slate-500">Conta não encontrada.</main>;

  return <AccountForm conta={conta} />;
}
