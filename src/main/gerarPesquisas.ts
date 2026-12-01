import normalizarTexto from "../util/normalizarTexto.js";
import { GrupoMotocicletas } from "./tipos.js";

export type AlternativaPesquisa = {
  pesquisa: string;
  termosObrigatorios: string[];
  identificacao: string;
  anosVersao?: number[];
};

export default function gerarPesquisas(
  grupo: GrupoMotocicletas,
  nomePeca: string,
): AlternativaPesquisa[] {
  const alternativas = new Map<string, AlternativaPesquisa>();

  for (const motocicleta of grupo.motocicletas) {
    const modelo = motocicleta.modelo.trim();

    if (!modelo) {
      continue;
    }

    if (motocicleta.versoes.length === 0) {
      adicionarAlternativa(modelo);
    }

    for (const versao of motocicleta.versoes) {
      const nome = versao.nome?.trim();
      const alias = versao.alias?.trim();
      const complemento = nome ? ` ${nome}` : "";
      const anosVersao = versao.anos.length > 0 ? versao.anos : undefined;

      // Toda versão pode ser encontrada pela nomenclatura do modelo.
      adicionarAlternativa(`${modelo}${complemento}`, anosVersao);

      // O alias é uma segunda pesquisa, nunca um termo adicional obrigatório.
      if (alias) {
        adicionarAlternativa(`${alias}${complemento}`, anosVersao);
      }
    }

    function adicionarAlternativa(identificacao: string, anosVersao?: number[]) {
      const termosObrigatorios = normalizarTexto(identificacao)
        .split(/\s+/)
        .filter(Boolean);

      const pesquisa = `${nomePeca} ${identificacao}`.trim();
      const chave = normalizarTexto(pesquisa);
      const existente = alternativas.get(chave);

      if (existente) {
        existente.anosVersao = existente.anosVersao === undefined || anosVersao === undefined
          ? undefined
          : [...new Set([...existente.anosVersao, ...anosVersao])];
      } else {
        alternativas.set(chave, {
          pesquisa,
          termosObrigatorios,
          identificacao,
          anosVersao,
        });
      }
    }
  }

  return [...alternativas.values()];
}
