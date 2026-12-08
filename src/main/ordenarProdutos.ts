import { Produto } from "./tipos.js";
import { Ordenacao } from "./gerarUrl.js";

function valorNumerico(preco: string): number {
  const normalizado = preco.trim().replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
  const valor = Number(normalizado);

  return normalizado && Number.isFinite(valor) ? valor : Number.POSITIVE_INFINITY;
}

export default function ordenarProdutos(
  produtos: Produto[],
  ordenacao: Ordenacao = Ordenacao.MENOR_PRECO,
): Produto[] {
  if (ordenacao === Ordenacao.RELEVANCIA) {
    return [...produtos];
  }

  const direcao = ordenacao === Ordenacao.MAIOR_PRECO ? -1 : 1;

  return [...produtos].sort((a, b) =>
    direcao * (valorNumerico(a.preco) - valorNumerico(b.preco))
    || a.titulo.localeCompare(b.titulo, "pt-BR"),
  );
}
