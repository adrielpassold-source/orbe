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

  /** Identifica todas as parcelas originadas da mesma compra. */
  compraId?: string;

  /** Posição desta parcela dentro da compra vinculada. */
  parcelaNumero?: number;

  /** Quantidade total de parcelas da compra vinculada. */
  totalParcelas?: number;
};
