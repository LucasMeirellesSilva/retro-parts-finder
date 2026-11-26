import { Detector } from "../main/tipos.js";
import normalizarTexto from "../util/normalizarTexto.js";

export type TipoEngrenagem = "motora" | "movida";

const termosPorTipo = {
  motora: ["motora", "primaria", "primario"],
  movida: ["movida", "secundaria", "secundario"],
} satisfies Record<TipoEngrenagem, string[]>;

function contemTermo(texto: string, termo: string): boolean {
  return new RegExp(`\\b${termo}\\b`).test(texto);
}

export const detectarTipoEngrenagem: Detector<TipoEngrenagem> = (titulo) => {
  const tituloNormalizado = normalizarTexto(titulo);

  if (termosPorTipo.motora.some((termo) => contemTermo(tituloNormalizado, termo))) {
    return "motora";
  }

  if (termosPorTipo.movida.some((termo) => contemTermo(tituloNormalizado, termo))) {
    return "movida";
  }

  return undefined;
};
