import normalizarTexto from "../util/normalizarTexto.js";
import type { Marca } from "./tipos.js";

export type AlternativaMarcaBusca = {
  marca?: Marca;
  termosObrigatorios: string[];
};

const KMP_EXTERNAL_ID = "12084392";

export function tituloContemPremium(titulo: string): boolean {
  return /\bpremium\b/.test(normalizarTexto(titulo));
}

export default function gerarMarcasBusca(
  marca: Marca | undefined,
  ehBuscaPistaoComAnel: boolean,
): AlternativaMarcaBusca[] {
  if (!marca) {
    return [{ termosObrigatorios: [] }];
  }

  const nomeMarcaNormalizado = normalizarTexto(marca.nome.trim());
  const ehKmpPremium = nomeMarcaNormalizado === "kmp premium";

  if (ehBuscaPistaoComAnel && ehKmpPremium) {
    return [
      {
        marca: { nome: "KMP", externalId: KMP_EXTERNAL_ID },
        termosObrigatorios: ["Premium"],
      },
      { marca, termosObrigatorios: [] },
    ];
  }

  return [{ marca, termosObrigatorios: [] }];
}
