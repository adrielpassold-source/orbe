"use client";

import { ChevronRight, FolderTree, Tags, CreditCard, Landmark } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ConfiguracoesPage() {
  const router = useRouter();

  const itens = [
    {
      titulo: "Categorias",
      descricao: "Gerenciar categorias",
      icone: FolderTree,
      rota: "/configuracoes/categorias",
    },
    {
      titulo: "Subcategorias",
      descricao: "Gerenciar subcategorias",
      icone: Tags,
      rota: "/configuracoes/subcategorias",
    },
    {
      titulo: "Pagamentos",
      descricao: "Gerenciar formas de pagamento",
      icone: CreditCard,
      rota: "/configuracoes/pagamentos",
    },
    {
      titulo: "Contas",
      descricao: "Gerenciar onde seu dinheiro fica",
      icone: Landmark,
      rota: "/configuracoes/contas",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F4F6F8]">
      <div className="mx-auto max-w-md p-6">

        <h1 className="mb-8 mt-8 text-3xl font-bold text-[#234E70]">
          Configurações
        </h1>

        <div className="space-y-4">
          {itens.map((item) => {
            const Icon = item.icone;

            return (
              <button
                key={item.titulo}
                onClick={() => router.push(item.rota)}
                className="flex w-full items-center rounded-2xl bg-white p-5 shadow transition hover:shadow-md"
              >
                <div className="mr-4 rounded-xl bg-[#234E70] p-3">
                  <Icon className="text-white" size={22} />
                </div>

                <div className="flex-1 text-left">
                  <p className="font-semibold">
                    {item.titulo}
                  </p>

                  <p className="text-sm text-slate-500">
                    {item.descricao}
                  </p>
                </div>

                <ChevronRight />
              </button>
            );
          })}
        </div>

      </div>
    </main>
  );
}
