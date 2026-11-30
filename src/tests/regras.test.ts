import assert from "node:assert/strict";
import test from "node:test";

import { buscaPistaoSemAnel } from "../config_buscas/pistao.js";
import encontrarProdutos from "../main/encontrarProdutos.js";
import { Produto } from "../main/tipos.js";

test("busca de pistão sem anel rejeita anúncios com anéis ou kits", () => {
  const produtos: Produto[] = [
    "Pistão DT 200 e anel",
    "Pistão DT 200 e anéis",
    "Pistão DT 200 com anéis",
    "Pistão DT 200 c/ aneis",
    "Pistão DT 200 c/ anel",
    "Kit pistão DT 200 sem anel",
    "Pistão DT 200 sem anel",
    "Pistão DT 200 s anel",
    "Pistão DT 200 s/ anel",
    "Pistão DT 200 s anéis",
    "Pistão DT 200 sem anéis",
  ].map((titulo) => ({ titulo, preco: "100", link: "" }));

  const resultado = encontrarProdutos(produtos, [], buscaPistaoSemAnel);

  assert.deepEqual(
    resultado.filtrados.map(({ titulo }) => titulo),
    [
      "Pistão DT 200 sem anel",
      "Pistão DT 200 s/ anel",
      "Pistão DT 200 sem anéis",
    ],
  );
});
