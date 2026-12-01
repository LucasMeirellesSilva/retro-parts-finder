import assert from "node:assert/strict";
import test from "node:test";

import consolidarProdutos from "../main/consolidarProdutos.js";
import gerarPesquisas from "../main/gerarPesquisas.js";
import { GrupoMotocicletas, Produto } from "../main/tipos.js";

function grupo(motocicletas: GrupoMotocicletas["motocicletas"]): GrupoMotocicletas {
  return { nome: "teste", codigo: "teste", motocicletas };
}

test("gera termos do modelo sem usar a marca", () => {
  const alternativas = gerarPesquisas(grupo([{
    marca: "Yamaha",
    modelo: "DT 180",
    versoes: [{ anos: [1980] }],
  }]), "pistao");

  assert.deepEqual(alternativas.map(({ termosObrigatorios }) => termosObrigatorios), [["dt", "180"]]);
  assert.deepEqual(alternativas.map(({ anosVersao }) => anosVersao), [[1980]]);
});

test("acrescenta o nome da versão ao modelo", () => {
  const alternativas = gerarPesquisas(grupo([{
    modelo: "DT 180",
    versoes: [{ nome: "Super", anos: [] }],
  }]), "pistao");

  assert.deepEqual(alternativas.map(({ termosObrigatorios }) => termosObrigatorios), [["dt", "180", "super"]]);
});

test("pesquisa modelo e alias de uma versão, inclusive em grupos com várias motos", () => {
  const alternativas = gerarPesquisas(grupo([
    { modelo: "DT 180", versoes: [{ alias: "DTN 180", anos: [] }] },
    { modelo: "CG 125", versoes: [{ anos: [] }] },
  ]), "pistao");

  assert.deepEqual(alternativas.map(({ termosObrigatorios }) => termosObrigatorios), [
    ["dt", "180"],
    ["dtn", "180"],
    ["cg", "125"],
  ]);
});

test("consolida pela URL, mas preserva anúncios distintos com títulos iguais", () => {
  const produtos: Produto[] = [
    { titulo: "Pistao DT 180", preco: "10", link: "https://site.test/MLB-1?source=a" },
    { titulo: "Pistao DT 180", preco: "10", link: "https://site.test/MLB-1?source=b" },
    { titulo: "Pistao DT 180", preco: "12", link: "https://site.test/MLB-2" },
  ];

  assert.deepEqual(consolidarProdutos(produtos), [produtos[0], produtos[2]]);
});
