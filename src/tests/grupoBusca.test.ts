import assert from "node:assert/strict";
import test from "node:test";

import { MEDIDAS, criarExtratorMedidas } from "../extratores/medidas.js";
import encontrarProdutos from "../main/encontrarProdutos.js";
import { ConfiguracaoBusca, Produto } from "../main/tipos.js";

const configuracaoMedidas: ConfiguracaoBusca<string> = {
  termoPesquisa: "aneis segmento",
  regras: [],
  extrator: criarExtratorMedidas(MEDIDAS.PISTAO_OU_ANEL),
  chaveGrupo: (extracao) => extracao,
};

test("filtra produtos e grupos pela chave de grupo informada", () => {
  const produtos: Produto[] = [
    { titulo: "Anel segmento medida 0,50", preco: "10", link: "050" },
    { titulo: "Anel segmento medida 0,75", preco: "15", link: "075" },
    { titulo: "Anel segmento medidas 0,50 e 0,75", preco: "20", link: "050-075" },
  ];

  const resultado = encontrarProdutos(
    produtos,
    [],
    configuracaoMedidas,
    undefined,
    "050",
  );

  assert.deepEqual(resultado.filtrados, [produtos[0], produtos[2]]);
  assert.deepEqual(resultado.grupos, {
    "050": [produtos[0], produtos[2]],
  });
  assert.deepEqual(
    resultado.resultadosExtracao?.map(({ produto }) => produto),
    [produtos[0], produtos[2]],
  );
});

test("grupo informado sem correspondências retorna listas vazias", () => {
  const produtos: Produto[] = [
    { titulo: "Anel segmento medida 0,75", preco: "15", link: "075" },
  ];

  const resultado = encontrarProdutos(
    produtos,
    [],
    configuracaoMedidas,
    undefined,
    "050",
  );

  assert.deepEqual(resultado.filtrados, []);
  assert.deepEqual(resultado.grupos, { "050": [] });
  assert.deepEqual(resultado.resultadosExtracao, []);
});
