export type Category = {
  id: string;

  nome: string;

  icone: string;

  cor: string;

  ativo: boolean;

  ordem: number;

  /**
   * Limite mensal planejado para a categoria.
   * 0 = sem orçamento definido.
   */
  orcamento: number;
};