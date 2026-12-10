import assert from "node:assert/strict";
import test from "node:test";

import gerarMarcasBusca, {
  tituloContemPremium,
} from "../main/gerarMarcasBusca.js";

test("busca de pistão com anéis para KMP Premium consulta os dois códigos", () => {
  const marca = { nome: "KMP Premium", externalId: "premium-id" };

  const alternativas = gerarMarcasBusca(marca, true);

  assert.deepEqual(alternativas, [
    {
      marca: { nome: "KMP", externalId: "12084392" },
      termosObrigatorios: ["Premium"],
    },
    {
      marca,
      termosObrigatorios: [],
    },
  ]);
});

test("KMP Premium em outra categoria não gera busca KMP adicional", () => {
  const marca = { nome: "KMP Premium", externalId: "premium-id" };

  assert.deepEqual(gerarMarcasBusca(marca, false), [
    { marca, termosObrigatorios: [] },
  ]);
});

test("outras marcas não ativam a exceção na busca de pistão com anéis", () => {
  const marca = { nome: "Premium", externalId: "premium-id" };

  assert.deepEqual(gerarMarcasBusca(marca, true), [
    { marca, termosObrigatorios: [] },
  ]);
});

test("marca não informada gera busca sem filtro e sem termo adicional", () => {
  assert.deepEqual(gerarMarcasBusca(undefined, true), [
    { termosObrigatorios: [] },
  ]);
});

test("reconhece Premium como palavra inteira no título", () => {
  assert.equal(tituloContemPremium("Pistão Premium STD"), true);
  assert.equal(tituloContemPremium("Pistão Premiumizado STD"), false);
});
