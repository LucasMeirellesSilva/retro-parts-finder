import { Detector } from "../main/tipos.js";
import normalizarTexto from "../util/normalizarTexto.js";

export type PresencaChave = "com" | "sem";

export const detectarPresencaChave: Detector<PresencaChave> = (titulo) => {
  const normalizado = normalizarTexto(titulo);

  if (/\b(?:sem|s\/)\s*-?\s*chaves?\b/.test(normalizado)) {
    return "sem";
  }

  if (/\b(?:com|c\/)\s*-?\s*chaves?\b/.test(normalizado)) {
    return "com";
  }

  return /\bchaves?\b/.test(normalizado) ? "com" : undefined;
};
