import encontrarProdutos from "./encontrarProdutos.js";
import gerarPesquisas, { AlternativaPesquisa } from "./gerarPesquisas.js";
import gerarMarcasBusca, {
  AlternativaMarcaBusca,
  tituloContemPremium,
} from "./gerarMarcasBusca.js";
import gerarUrl, { Ordenacao } from "./gerarUrl.js";
import consolidarProdutos from "./consolidarProdutos.js";
import {
  ArgumentosExecucaoBusca,
  Produto,
  ResultadoBusca,
} from "./tipos.js";

async function buscarPagina(
  page: ArgumentosExecucaoBusca<unknown>["page"],
  pesquisa: string,
  marca: AlternativaMarcaBusca["marca"],
  pagina: number,
  ordenacao: Ordenacao,
): Promise<Produto[]> {
  await page.goto(gerarUrl({ pesquisa, marca, pagina, ordenacao }), { waitUntil: "domcontentloaded", timeout: 10_000 });
  await page.waitForFunction(() => document.querySelector(".ui-search-rescue") || document.querySelectorAll(".poly-card__content").length > 0);

  return page.locator(".poly-card__content").evaluateAll((cards) => cards.map((card) => {
    const titulo = card.querySelector("a.poly-component__title") as HTMLAnchorElement | null;
    const preco = card.querySelector(".andes-money-amount__fraction");
    return { titulo: titulo?.textContent?.trim() ?? "", preco: preco?.textContent?.trim() ?? "", link: titulo?.href ?? "" };
  }));
}

async function executarAlternativa<T>(
  argumentos: ArgumentosExecucaoBusca<T>,
  alternativa: AlternativaPesquisa,
  alternativaMarca: AlternativaMarcaBusca,
  ordenacao: Ordenacao,
): Promise<Produto[]> {
  const { page, configuracao, paginaMaxima = 3, minimoResultados = 10 } = argumentos;
  const aceitos: Produto[] = [];

  for (let pagina = 1; pagina <= paginaMaxima && aceitos.length < minimoResultados; pagina++) {
    const produtos = await buscarPagina(
      page,
      alternativa.pesquisa,
      alternativaMarca.marca,
      pagina,
      ordenacao,
    );
    const filtrados = encontrarProdutos(
      produtos,
      [...alternativa.termosObrigatorios, ...alternativaMarca.termosObrigatorios],
      configuracao,
      alternativa.anosVersao,
      argumentos.grupo,
    ).filtrados;

    aceitos.push(...(
      alternativaMarca.termosObrigatorios.includes("Premium")
        ? filtrados.filter(({ titulo }) => tituloContemPremium(titulo))
        : filtrados
    ));
  }

  return aceitos;
}

/** Executa todas as identificações do grupo e extrai somente após consolidar anúncios. */
export default async function executarBusca<T>(
  argumentos: ArgumentosExecucaoBusca<T>,
): Promise<ResultadoBusca<T>> {
  const ordenacao = argumentos.ordenacao ?? Ordenacao.MENOR_PRECO;
  const alternativas = gerarPesquisas(argumentos.grupoMotocicletas, argumentos.configuracao.termoPesquisa);
  const alternativasMarca = gerarMarcasBusca(
    argumentos.marca,
    argumentos.configuracao.id === "buscaPistaoComAnel",
  );
  const encontrados: Produto[] = [];

  for (const alternativaMarca of alternativasMarca) {
    for (const alternativa of alternativas) {
      encontrados.push(...await executarAlternativa(
        argumentos,
        alternativa,
        alternativaMarca,
        ordenacao,
      ));
    }
  }

  const filtrados = consolidarProdutos(encontrados);
  // Com termos vazios, regraPesquisa permanece verdadeira. Reaplicar as demais
  // regras mantém o mesmo contrato antes de executar extratores e agrupamentos.
  return {
    ...encontrarProdutos(
      filtrados,
      [],
      argumentos.configuracao,
      undefined,
      argumentos.grupo,
    ),
    ordenacao,
  };
}
