export type Lancamento = {
  id: string;

  categoriaId: string;

  subcategoriaId: string;

  contaId: string;

  pagamentoId: string;

  cartaoId?: string;

  descricao: string;

  observacao?: string;

  valor: number;

  data: string;
};