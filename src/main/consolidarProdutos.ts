import { Produto } from "./tipos.js";

function chaveProduto(produto: Produto): string | undefined {
  try {
    const url = new URL(produto.link);
    url.search = "";
    url.hash = "";
    return url.toString().replace(/\/$/, "");
  } catch {
    return undefined;
  }
}

/** Remove somente anúncios com URL estável idêntica; títulos iguais continuam distintos. */
export default function consolidarProdutos(produtos: Produto[]): Produto[] {
  const chaves = new Set<string>();

  return produtos.filter((produto) => {
    const chave = chaveProduto(produto);

    if (!chave || chaves.has(chave)) {
      return !chave;
    }

    chaves.add(chave);
    return true;
  });
}
