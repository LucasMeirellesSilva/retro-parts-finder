import { ConfiguracaoBusca } from "../main/tipos.js";
import {
  regraPesquisa,
  regraPresencaChaveDetectada,
  regraSemTermosExcluidos,
} from "../main/regras.js";

const termosExcluidosCapaChaveIgnicao = ["chave", "chaves"];

export const buscaChaveIgnicao: ConfiguracaoBusca<string> = {
  termoPesquisa: "capa chave ignicao",
  regras: [
    regraPesquisa,
    regraPresencaChaveDetectada,
    regraSemTermosExcluidos(termosExcluidosCapaChaveIgnicao),
  ],
};
