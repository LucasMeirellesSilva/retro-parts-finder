import normalizarTexto from "../util/normalizarTexto.js";

export type PresencaJanelas = "com" | "sem";

export const detectarPresencaJanelas = (titulo: string): PresencaJanelas => {
  const normalizado = normalizarTexto(titulo);

  if (/\b(?:sem|s\/)\s*-?\s*janelas?\b/.test(normalizado)) {
    return "sem";
  }

  if (/\b(?:com|c\/)\s*-?\s*janelas?\b/.test(normalizado)) {
    return "com";
  }

  return "sem";
};
