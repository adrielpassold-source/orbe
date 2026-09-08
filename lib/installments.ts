export function dividirEmParcelas(valorTotal: number, totalParcelas: number) {
  const totalCentavos = Math.round(valorTotal * 100);

  if (!Number.isSafeInteger(totalCentavos) || totalCentavos <= 0) {
    throw new Error("Informe um valor válido para parcelar.");
  }

  if (!Number.isInteger(totalParcelas) || totalParcelas < 1 || totalParcelas > 12) {
    throw new Error("Escolha entre 1 e 12 parcelas.");
  }

  const valorBase = Math.floor(totalCentavos / totalParcelas);
  const resto = totalCentavos % totalParcelas;

  return Array.from(
    { length: totalParcelas },
    (_, indice) => (valorBase + (indice >= totalParcelas - resto ? 1 : 0)) / 100
  );
}
