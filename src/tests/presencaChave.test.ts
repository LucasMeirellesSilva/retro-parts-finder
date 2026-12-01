import assert from "node:assert/strict";
import test from "node:test";

import { buscaChaveIgnicao } from "../config_buscas/chaveIgnicao.js";
import { detectarPresencaChave } from "../detectores/presencaChave.js";
import encontrarProdutos from "../main/encontrarProdutos.js";
import { Produto } from "../main/tipos.js";

test("detecta chave incluída quando há marcador afirmativo", () => {
  assert.equal(detectarPresencaChave("Peça C/ Chave"), "com");
  assert.equal(detectarPresencaChave("Peça com chaves"), "com");
});

test("assume chave incluída quando o título não especifica a presença", () => {
  assert.equal(detectarPresencaChave("Chave de ignição"), "com");
  assert.equal(detectarPresencaChave("Jogo de chaves"), "com");
});

test("detecta chave ausente nas formas sem e S/", () => {
  assert.equal(detectarPresencaChave("Peça sem chave"), "sem");
  assert.equal(detectarPresencaChave("Peça sem chaves"), "sem");
  assert.equal(detectarPresencaChave("Peça S/ chave"), "sem");
  assert.equal(detectarPresencaChave("Peça s/ chaves"), "sem");
  assert.equal(detectarPresencaChave("Chave ignição S/chave"), "sem");
});

test("não infere presença quando o título não menciona chave", () => {
  assert.equal(
    detectarPresencaChave("Chave Ignição Contato Miolo C/ Trava"),
    "com",
  );
  assert.equal(detectarPresencaChave("Módulo de ignição"), undefined);
});

test("busca de chave de ignição separa anúncios com e sem chave", () => {
  const produtos: Produto[] = [
    { titulo: "Ignição Com Chave CG", preco: "100", link: "com" },
    { titulo: "Chave Ignição S/ chave", preco: "80", link: "sem" },
    { titulo: "Módulo de ignição", preco: "70", link: "indefinido" },
  ];

  const resultado = encontrarProdutos(produtos, [], buscaChaveIgnicao);

  assert.deepEqual(resultado.grupos, {
    "Com Chaves": [produtos[0]],
    "Sem Chaves": [produtos[1]],
  });
  assert.deepEqual(resultado.filtrados, [produtos[0], produtos[1]]);
});
