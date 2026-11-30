import assert from "node:assert/strict";
import test from "node:test";

import { extrairMedidas, MEDIDAS } from "../extratores/medidas.js";

test("não extrai 1,00 como prefixo de outra medida", () => {
  assert.deepEqual(
    extrairMedidas("Anel segmento DT 180 1,50 KMP", MEDIDAS.PISTAO_OU_ANEL),
    ["150"],
  );
  assert.deepEqual(
    extrairMedidas("Anel segmento DT 180 1.25 mm", MEDIDAS.PISTAO_OU_ANEL),
    ["125"],
  );
});

test("continua aceitando representações de 1,00", () => {
  for (const medida of ["1", "1,0", "1.0", "1,00", "1.00", "1,00 mm"]) {
    assert.deepEqual(
      extrairMedidas(`Anel segmento DT 180 ${medida}`, MEDIDAS.PISTAO_OU_ANEL),
      ["100"],
      medida,
    );
  }
});
