"use client";

import Button from "@/components/ui/button";

type Props = {
  tipo: string;
  periodo: string;

  setTipo: (v: string) => void;
  setPeriodo: (v: string) => void;

  aberto: boolean;
  onClose: () => void;
};

export default function FilterSheet({
  tipo,
  periodo,
  setTipo,
  setPeriodo,
  aberto,
  onClose,
}: Props) {
  if (!aberto) return null;

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/40"
      />

      <div className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl bg-white p-6 shadow-xl">
        <div className="mx-auto max-w-md space-y-6">

          <h2 className="text-2xl font-bold">
            Filtros
          </h2>

          <div>
            <label className="mb-2 block font-medium">
              Tipo
            </label>

            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="h-14 w-full rounded-2xl border bg-white px-4"
            >
              <option value="todos">Todos</option>
              <option value="receitas">Receitas</option>
              <option value="despesas">Despesas</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Período
            </label>

            <select
              value={periodo}
              onChange={(e) => setPeriodo(e.target.value)}
              className="h-14 w-full rounded-2xl border bg-white px-4"
            >
              <option value="todos">Todos</option>
              <option value="hoje">Hoje</option>
              <option value="mes">Este mês</option>
              <option value="ano">Este ano</option>
            </select>
          </div>

          <Button
            className="h-14 w-full"
            onClick={onClose}
          >
            Aplicar filtros
          </Button>

        </div>
      </div>
    </>
  );
}