import assert from "node:assert/strict";
import test from "node:test";

import gerarUrl, { Ordenacao } from "../main/gerarUrl.js";

test("usa menor preço quando a ordenação não é informada", () => {
  assert.match(gerarUrl({ pesquisa: "camisa cilindro" }), /_OrderId_PRICE_/);
});

test("gera URL sem ordenação de preço para relevância", () => {
  const url = gerarUrl({
    pesquisa: "camisa cilindro",
    ordenacao: Ordenacao.RELEVANCIA,
  });

  assert.doesNotMatch(url, /_OrderId_PRICE/);
});

test("gera URL em ordem de maior preço quando solicitado", () => {
  assert.match(
    gerarUrl({ pesquisa: "camisa cilindro", ordenacao: Ordenacao.MAIOR_PRECO }),
    /_OrderId_PRICE_DESC_/,
  );
});
