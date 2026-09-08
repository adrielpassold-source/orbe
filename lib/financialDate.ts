export function dataParaInput(data: Date) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

export function dataInicialDoMes(mesSelecionado: Date) {
  return dataParaInput(
    new Date(
      mesSelecionado.getFullYear(),
      mesSelecionado.getMonth(),
      1,
      12
    )
  );
}

export function dataDoLancamentoParaInput(valor: string) {
  const dataCurta = /^(\d{4}-\d{2}-\d{2})/.exec(valor);

  return dataCurta ? dataCurta[1] : dataParaInput(new Date(valor));
}

export function dataFinanceira(valor: string) {
  const dataCurta = /^(\d{4})-(\d{2})-(\d{2})/.exec(valor);

  if (dataCurta) {
    return new Date(Number(dataCurta[1]), Number(dataCurta[2]) - 1, Number(dataCurta[3]), 12);
  }

  return new Date(valor);
}

export function adicionarMeses(data: string, quantidade: number) {
  const [ano, mes, dia] = data.split("-").map(Number);
  const ultimoDiaDoDestino = new Date(ano, mes + quantidade, 0).getDate();

  return dataParaInput(
    new Date(
      ano,
      mes - 1 + quantidade,
      Math.min(dia, ultimoDiaDoDestino),
      12
    )
  );
}
