"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  PieChart,
  AlertTriangle,
  CheckCircle2,
  Wallet,
} from "lucide-react";

import { useBudget } from "@/hooks/useBudget";

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export default function SpendingInsights() {
  const categorias = useBudget();

  return (
    <section className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="rounded-2xl bg-[#234E70]/10 p-3">
            <PieChart
              size={22}
              className="text-[#234E70]"
            />
          </div>

          <div>

            <p className="text-sm text-slate-500">
              Orçamento
            </p>

            <h2 className="text-xl font-bold text-slate-900">
              Controle por categoria
            </h2>

          </div>

        </div>

      </div>

      <div className="space-y-6">

        {categorias
          .filter((c) => c.orcamento > 0)
          .sort(
            (a, b) =>
              b.percentual - a.percentual
          )
          .map((categoria) => {

            const cor =
              categoria.status === "critico"
                ? "bg-rose-500"
                : categoria.status === "atencao"
                ? "bg-amber-500"
                : "bg-emerald-500";

            return (

              <div
                key={categoria.id}
                className="rounded-2xl border border-slate-100 p-4"
              >

                <div className="mb-3 flex items-start justify-between">

                  <div>

                    <h3 className="font-semibold text-slate-800">
                      {categoria.nome}
                    </h3>

                    <p className="text-xs text-slate-500">

                      {moeda(categoria.gasto)}

                      {" de "}

                      {moeda(
                        categoria.orcamento
                      )}

                    </p>

                  </div>

                  {categoria.status ===
                  "normal" ? (
                    <CheckCircle2
                      size={20}
                      className="text-emerald-600"
                    />
                  ) : (
                    <AlertTriangle
                      size={20}
                      className={
                        categoria.status ===
                        "critico"
                          ? "text-rose-600"
                          : "text-amber-600"
                      }
                    />
                  )}

                </div>

                <div className="mb-4 h-3 overflow-hidden rounded-full bg-slate-100">

                  <div
                    className={`h-full rounded-full ${cor}`}
                    style={{
                      width: `${Math.min(
                        categoria.percentual,
                        100
                      )}%`,
                    }}
                  />

                </div>

                {!categoria.excedido ? (

                  <div className="grid grid-cols-2 gap-4 text-sm">

                    <div>

                      <p className="text-slate-500">
                        Restam
                      </p>

                      <p className="font-semibold">
                        {moeda(
                          categoria.restante
                        )}
                      </p>

                    </div>

                    <div>

                      <p className="text-slate-500">
                        Pode gastar
                      </p>

                      <p className="font-semibold text-[#234E70]">
                        {moeda(
                          categoria.gastoDiarioDisponivel
                        )}
                        <span className="text-xs font-normal">
                          {" "}
                          / dia
                        </span>
                      </p>

                    </div>

                  </div>

                ) : (

                  <div className="rounded-xl bg-rose-50 p-3">

                    <p className="text-sm font-medium text-rose-700">

                      Você ultrapassou o orçamento em

                    </p>

                    <p className="mt-1 text-lg font-bold text-rose-700">

                      {moeda(
                        Math.abs(
                          categoria.restante
                        )
                      )}

                    </p>

                  </div>

                )}

              </div>

            );

          })}

      </div>

      {categorias.filter(
        (c) => c.orcamento > 0
      ).length === 0 && (

        <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-6 py-12 text-center">

          <Wallet
            size={42}
            className="mx-auto mb-4 text-slate-300"
          />

          <p className="font-medium text-slate-600">
            Nenhum orçamento configurado.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Defina um orçamento nas categorias para começar o acompanhamento.
          </p>

        </div>

      )}

      <Link
        href="/configuracoes/categorias"
        className="mt-8 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-[#234E70] transition hover:bg-slate-100"
      >
        Configurar orçamentos

        <ArrowUpRight size={16} />

      </Link>

    </section>
  );
}
