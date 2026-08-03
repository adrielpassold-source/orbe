import { Lancamento } from "@/types/finance";

const STORAGE_KEY = "orbe-lancamentos";

export const LocalRepository = {
  listar(): Lancamento[] {
    if (typeof window === "undefined") return [];

    const dados = localStorage.getItem(STORAGE_KEY);

    return dados ? JSON.parse(dados) : [];
  },

  buscar(id: string) {
    return this.listar().find((l) => l.id === id);
  },

  salvar(lancamento: Lancamento) {
    const lista = this.listar();

    lista.unshift(lancamento);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(lista)
    );
  },

  atualizar(id: string, novo: Lancamento) {
    const lista = this.listar().map((l) =>
      l.id === id ? novo : l
    );

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(lista)
    );
  },

  excluir(id: string) {
    const lista = this.listar().filter(
      (l) => l.id !== id
    );

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(lista)
    );
  },
};