"use client";

import Button from "@/components/ui/button";

type Props = {
  tipo: string;
  setTipo: (v: string) => void;
  aberto: boolean;
  onClose: () => void;
};

export default function FilterSheet({
  tipo,
  setTipo,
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
          <h2 className="text-2xl font-bold">Filtros</h2>

          <div>
            <label className="mb-2 block font-medium" htmlFor="tipo">
              Tipo
            </label>

            <select
              id="tipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="h-14 w-full rounded-2xl border bg-white px-4"
            >
              <option value="todos">Todos</option>
              <option value="receitas">Receitas</option>
              <option value="despesas">Despesas</option>
            </select>
          </div>

          <Button className="h-14 w-full" onClick={onClose}>
            Aplicar filtros
          </Button>
        </div>
      </div>
    </>
  );
}
