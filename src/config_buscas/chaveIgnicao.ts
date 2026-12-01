import { ConfiguracaoBusca } from "../main/tipos.js";
import { detectarPresencaChave, PresencaChave } from "../detectores/presencaChave.js";
import {
  regraPesquisa,
  regraPresencaChaveDetectada,
  regraSemTermosExcluidos,
} from "../main/regras.js";

const termosExcluidosChaveIgnicao = ["capa"];

export const buscaChaveIgnicao: ConfiguracaoBusca<PresencaChave> = {
  termoPesquisa: "chave ignicao",
  regras: [
    regraPesquisa,
    regraPresencaChaveDetectada,
    regraSemTermosExcluidos(termosExcluidosChaveIgnicao),
  ],
  extrator: (titulo): PresencaChave[] => {
    const presenca = detectarPresencaChave(titulo);
    return presenca ? [presenca] : [];
  },
  chaveGrupo: (presenca) =>
    presenca === "com" ? "Com Chaves" : "Sem Chaves",
};
