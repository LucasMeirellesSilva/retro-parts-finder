import {
  detectarTipoEngrenagem,
  TipoEngrenagem,
} from "../detectores/tipoEngrenagem.js";

export function extrairEngrenagensTacometro(titulo: string): TipoEngrenagem[] {
  const tipo = detectarTipoEngrenagem(titulo);

  return tipo ? [tipo] : [];
}
