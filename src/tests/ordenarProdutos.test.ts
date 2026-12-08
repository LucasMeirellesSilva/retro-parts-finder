import assert from "node:assert/strict";
import test from "node:test";

import ordenarProdutos from "../main/ordenarProdutos.js";
import { Ordenacao } from "../main/gerarUrl.js";
import { Produto } from "../main/tipos.js";

const produtos: Produto[] = [
  { titulo: "Mais caro", preco: "R$ 200,00", link: "caro" },
  { titulo: "Mais barato", preco: "R$ 50,00", link: "barato" },
  { titulo: "Intermediário", preco: "R$ 100,00", link: "medio" },
];

test("ordena por menor preço por padrão", () => {
  assert.deepEqual(
    ordenarProdutos(produtos).map(({ link }) => link),
    ["barato", "medio", "caro"],
  );
});

test("preserva a relevância recebida da busca", () => {
  assert.deepEqual(
    ordenarProdutos(produtos, Ordenacao.RELEVANCIA),
    produtos,
  );
});

test("ordena por maior preço quando solicitado", () => {
  assert.deepEqual(
    ordenarProdutos(produtos, Ordenacao.MAIOR_PRECO).map(({ link }) => link),
    ["caro", "medio", "barato"],
  );
});
