type CategoriaLegada = {
  id: string;
  nome: string;
};

type SubcategoriaLegada = CategoriaLegada & {
  categoriaId: string;
};

export const categorias: CategoriaLegada[] = [
  { id: "alimentacao", nome: "Alimentação" },
  { id: "moradia", nome: "Moradia" },
  { id: "transporte", nome: "Transporte" },
  { id: "saude", nome: "Saúde" },
  { id: "lazer", nome: "Lazer" },
  { id: "receitas", nome: "Receitas" },
];

export const subcategorias: SubcategoriaLegada[] = [
  { id: "mercado", categoriaId: "alimentacao", nome: "Mercado" },
  { id: "restaurante", categoriaId: "alimentacao", nome: "Restaurante" },
  { id: "combustivel", categoriaId: "transporte", nome: "Combustível" },
  { id: "uber", categoriaId: "transporte", nome: "Uber" },
  { id: "aluguel", categoriaId: "moradia", nome: "Aluguel" },
  { id: "energia", categoriaId: "moradia", nome: "Energia" },
  { id: "salario", categoriaId: "receitas", nome: "Salário" },
];
