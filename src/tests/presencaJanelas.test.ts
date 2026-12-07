import assert from "node:assert/strict";
import test from "node:test";

import { buscaCamisaCilindro } from "../config_buscas/camisaCilindro.js";
import { detectarPresencaJanelas } from "../detectores/presencaJanelas.js";
import encontrarProdutos from "../main/encontrarProdutos.js";
import { Produto } from "../main/tipos.js";

test("detecta janelas nas formas com e C/", () => {
  assert.equal(detectarPresencaJanelas("Camisa cilindro com janela"), "com");
  assert.equal(detectarPresencaJanelas("Camisa cilindro c/ janela"), "com");
  assert.equal(detectarPresencaJanelas("Camisa cilindro C/ Janelas"), "com");
});

test("detecta ausência de janelas nas formas sem e S/", () => {
  assert.equal(detectarPresencaJanelas("Camisa cilindro sem janela"), "sem");
  assert.equal(detectarPresencaJanelas("Camisa cilindro s/ janela"), "sem");
  assert.equal(detectarPresencaJanelas("Camisa cilindro S/ Janelas"), "sem");
});

test("considera sem janelas quando o título não especifica a presença", () => {
  assert.equal(detectarPresencaJanelas("Camisa cilindro DT 180"), "sem");
});

test("agrupa camisas e cilindros com e sem janelas", () => {
  const produtos: Produto[] = [
    { titulo: "Camisa cilindro C/ janela DT 180", preco: "100", link: "com" },
    { titulo: "Camisa cilindro S/ Janelas DT 180", preco: "90", link: "sem" },
    { titulo: "Camisa cilindro DT 180", preco: "80", link: "nao-especificado" },
  ];

  const resultado = encontrarProdutos(produtos, [], buscaCamisaCilindro);

  assert.deepEqual(resultado.grupos, {
    "Com Janelas": [produtos[0]],
    "Sem Janelas": [produtos[1], produtos[2]],
  });
});
