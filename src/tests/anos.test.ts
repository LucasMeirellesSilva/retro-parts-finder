import assert from "node:assert/strict";
import test from "node:test";

import {
  anuncioCompativelComAnos,
  detectarAnos,
} from "../detectores/anos.js";
import encontrarProdutos from "../main/encontrarProdutos.js";

test("detecta anos completos e os intervalos completos", () => {
  assert.deepEqual(detectarAnos("Peça para moto 1990 Até 2001"), [
    { inicio: 1990, fim: 2001 },
  ]);
  assert.deepEqual(detectarAnos("Compatível com 1990"), [
    { inicio: 1990, fim: 1990 },
  ]);
});

test("reconhece intervalos com as formas abreviadas solicitadas", () => {
  for (const separador of ["~", " a ", " Até ", "/", "..."]) {
    assert.deepEqual(detectarAnos(`81${separador}84`), [
      { inicio: 1981, fim: 1984 },
    ]);
  }
});

test("interpreta o intervalo abreviado através da virada de século", () => {
  assert.deepEqual(detectarAnos("99~00"), [
    { inicio: 1999, fim: 2000 },
  ]);

  const anoAtual = new Date().getFullYear();
  const sufixoAnoAtual = String(anoAtual).slice(-2);
  assert.deepEqual(detectarAnos(`74~${sufixoAnoAtual}`), [
    { inicio: 1974, fim: anoAtual },
  ]);
});

test("ignora anos anteriores ao limite e além do ano atual", () => {
  const anoFuturo = new Date().getFullYear() + 1;

  assert.deepEqual(detectarAnos("1960, 1969 e 1973"), []);
  assert.deepEqual(detectarAnos("1974"), [{ inicio: 1974, fim: 1974 }]);
  assert.deepEqual(detectarAnos(`Modelo ${anoFuturo}`), []);
  assert.deepEqual(detectarAnos("73~74"), []);
});

test("confere anos detectados com os anos fornecidos para a versão", () => {
  assert.equal(anuncioCompativelComAnos("Moto 1990 até 2001", [1995]), true);
  assert.equal(anuncioCompativelComAnos("Moto 1990 até 2001", [1989]), false);
  assert.equal(anuncioCompativelComAnos("Moto 1968", [1995]), true);
  assert.equal(anuncioCompativelComAnos("Moto 1990", []), true);
});

test("filtra produtos pelos anos da versão durante a busca", () => {
  const produtos = [
    { titulo: "Peça Moto 1990", preco: "100", link: "1990" },
    { titulo: "Peça Moto 2001", preco: "100", link: "2001" },
    { titulo: "Peça Moto", preco: "100", link: "sem-ano" },
  ];
  const resultado = encontrarProdutos(
    produtos,
    [],
    { termoPesquisa: "peça", regras: [] },
    [1990],
  );

  assert.deepEqual(resultado.filtrados.map(({ link }) => link), ["1990", "sem-ano"]);
});
