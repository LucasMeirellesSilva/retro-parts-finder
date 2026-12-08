import {
  Produto,
  ConfiguracaoBusca,
  ResultadoExtracao,
  ContextoBusca,
  ResultadoBusca,
} from "./tipos.js";

import normalizarTexto from "../util/normalizarTexto.js";
import { anuncioCompativelComAnos } from "../detectores/anos.js";

export default function encontrarProdutos<T>(
  produtos: Produto[],
  termosObrigatorios: string[],
  config: ConfiguracaoBusca<T>,
  anosVersao?: number[],
  grupo?: string,
) {
  let filtrados = produtos.filter((produto) => {
    const ctx: ContextoBusca = {
      produto,
      titulo: normalizarTexto(produto.titulo),
      termosObrigatorios,
    };

    return config.regras.every((regra) => regra(ctx))
      && (anosVersao === undefined || anuncioCompativelComAnos(produto.titulo, anosVersao));
  });

  let resultadosExtracao: ResultadoExtracao<T>[] | undefined;

  if (config.extrator) {
    const extrator = config.extrator;

    resultadosExtracao = filtrados.map((produto) => ({
      produto,
      extracoes: extrator(produto.titulo),
    }));
  }

  let grupos: Record<string, Produto[]> | undefined;

  if (config.extrator && config.chaveGrupo) {
    const chaveGrupo = config.chaveGrupo;

    grupos = {};

    for (const resultado of resultadosExtracao ?? []) {
      const { produto, extracoes } = resultado;

      const gruposDoProduto = new Set(
        extracoes.map(chaveGrupo),
      );

      for (const grupo of gruposDoProduto) {
        grupos[grupo] ??= [];
        grupos[grupo].push(produto);
      }
    }
  }

  if (grupo !== undefined) {
    const produtosDoGrupo = new Set(grupos?.[grupo] ?? []);
    filtrados = filtrados.filter((produto) => produtosDoGrupo.has(produto));
    resultadosExtracao = resultadosExtracao?.filter(({ produto }) =>
      produtosDoGrupo.has(produto),
    );
    if (grupos) {
      grupos = { [grupo]: grupos[grupo] ?? [] };
    }
  }

  return {
    filtrados,
    resultadosExtracao,
    grupos,
  } satisfies ResultadoBusca<T>;
}
