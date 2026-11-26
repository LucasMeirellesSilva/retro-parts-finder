import normalizarTexto from "../util/normalizarTexto.js";
import { GrupoMotocicletas } from "./tipos.js";

export type AlternativaPesquisa = {
  pesquisa: string;
  termosObrigatorios: string[];
  identificacao: string;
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

      // Toda versão pode ser encontrada pela nomenclatura do modelo.
      adicionarAlternativa(`${modelo}${complemento}`);

      // O alias é uma segunda pesquisa, nunca um termo adicional obrigatório.
      if (alias) {
        adicionarAlternativa(`${alias}${complemento}`);
      }
    }

    function adicionarAlternativa(identificacao: string) {
      const termosObrigatorios = normalizarTexto(identificacao)
        .split(/\s+/)
        .filter(Boolean);

      const pesquisa = `${nomePeca} ${identificacao}`.trim();
      const chave = normalizarTexto(pesquisa);

      if (!alternativas.has(chave)) {
        alternativas.set(chave, {
          pesquisa,
          termosObrigatorios,
          identificacao,
        });
      }
    }
  }

  return [...alternativas.values()];
}
