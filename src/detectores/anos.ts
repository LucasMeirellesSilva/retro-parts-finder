import normalizarTexto from "../util/normalizarTexto.js";

export type IntervaloAnos = {
  inicio: number;
  fim: number;
};

const ANO_MINIMO = 1974;

function converterAno(texto: string): number | undefined {
  const ano = Number(texto);

  if (texto.length === 4) {
    return /^(?:19|20)\d{2}$/.test(texto)
      && ano >= ANO_MINIMO
      && ano <= new Date().getFullYear()
      ? ano
      : undefined;
  }

  const anoAtual = new Date().getFullYear();
  let anoExpandido = Math.floor(ANO_MINIMO / 100) * 100 + ano;

  if (anoExpandido < ANO_MINIMO) {
    anoExpandido += 100;
  }

  return anoExpandido <= anoAtual ? anoExpandido : undefined;
}

export function detectarAnos(titulo: string): IntervaloAnos[] {
  const textoNormalizado = normalizarTexto(titulo);
  const intervalos: IntervaloAnos[] = [];
  const trechosDeIntervalo: Array<[number, number]> = [];
  const regexIntervalo =
    /(?<!\d)((?:19|20)\d{2}|\d{2})\s*(?:~|\.\.\.|\/|\bate\b|\ba\b)\s*((?:19|20)\d{2}|\d{2})(?!\d)/g;

  for (const correspondencia of textoNormalizado.matchAll(regexIntervalo)) {
    const inicioTexto = correspondencia[1];
    const fimTexto = correspondencia[2];
    const posicao = correspondencia.index;

    trechosDeIntervalo.push([posicao, posicao + correspondencia[0].length]);

    const inicio = converterAno(inicioTexto);
    const fim = converterAno(fimTexto);

    if (inicio !== undefined && fim !== undefined && inicio <= fim) {
      intervalos.push({ inicio, fim });
    }
  }

  const regexAno = /(?<!\d)(?:19|20)\d{2}(?!\d)/g;

  for (const correspondencia of textoNormalizado.matchAll(regexAno)) {
    const posicao = correspondencia.index;
    const dentroDeIntervalo = trechosDeIntervalo.some(
      ([inicio, fim]) => posicao >= inicio && posicao < fim,
    );

    if (dentroDeIntervalo) {
      continue;
    }

    const ano = converterAno(correspondencia[0]);

    if (ano !== undefined) {
      intervalos.push({ inicio: ano, fim: ano });
    }
  }

  return intervalos;
}

export function anuncioCompativelComAnos(
  titulo: string,
  anosVersao: number[],
): boolean {
  if (anosVersao.length === 0) {
    return true;
  }

  const intervalos = detectarAnos(titulo);

  return intervalos.length === 0 || intervalos.some(({ inicio, fim }) =>
    anosVersao.some((ano) => ano >= inicio && ano <= fim),
  );
}
