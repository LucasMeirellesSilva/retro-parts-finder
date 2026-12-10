import assert from "node:assert/strict";
import test from "node:test";

import gerarUrl, { Ordenacao } from "../main/gerarUrl.js";

const marca = { nome: "KMP", externalId: "12084392" };

test("usa menor preço quando a ordenação não é informada", () => {
  assert.match(gerarUrl({ pesquisa: "camisa cilindro", marca }), /_OrderId_PRICE_/);
});

test("gera URL sem ordenação de preço para relevância", () => {
  const url = gerarUrl({
    pesquisa: "camisa cilindro",
    marca,
    ordenacao: Ordenacao.RELEVANCIA,
  });

  assert.doesNotMatch(url, /_OrderId_PRICE/);
});

test("gera URL em ordem de maior preço quando solicitado", () => {
  assert.match(
    gerarUrl({ pesquisa: "camisa cilindro", marca, ordenacao: Ordenacao.MAIOR_PRECO }),
    /_OrderId_PRICE_DESC_/,
  );
});

test("adiciona o código externalId da marca na URL", () => {
  assert.match(gerarUrl({ pesquisa: "camisa cilindro", marca }), /_BRAND_12084392/);
});

test("gera URL sem filtro de marca quando ela não é informada", () => {
  assert.doesNotMatch(gerarUrl({ pesquisa: "camisa cilindro" }), /_BRAND_/);
});
