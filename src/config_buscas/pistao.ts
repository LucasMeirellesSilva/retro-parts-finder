import { ConfiguracaoBusca } from "../main/tipos.js";
import { MEDIDAS, criarExtratorMedidas } from "../extratores/medidas.js";
import {
  regraPesquisa,
  regraPistao,
  regraPistaoSemAneis,
  regraSemCamisaOuCilindro,
  regraNaoJogoDeAneis,
  regraSemTermosExcluidos,
  regraPistaoComAneis,
  regraNaoIncompleto,
} from "../main/regras.js";

export const buscaPistaoSemAnel: ConfiguracaoBusca<string> = {
  termoPesquisa: "pistao sem aneis",
  regras: [
    regraPesquisa,
    regraPistao,
    regraPistaoSemAneis,
    regraSemCamisaOuCilindro,
    regraNaoJogoDeAneis,
    regraSemTermosExcluidos([
      "junta",
      "juntas",
      "biela",
    ]),
  ],
  extrator: criarExtratorMedidas(MEDIDAS.PISTAO_OU_ANEL),
  chaveGrupo: (extracao) => extracao,
};

export const buscaPistaoComAnel: ConfiguracaoBusca<string> = {
  id: "buscaPistaoComAnel",
  termoPesquisa: "pistao e aneis",
  regras: [
    regraPesquisa,
    regraPistao,
    regraPistaoComAneis,
    regraNaoIncompleto,
    regraSemCamisaOuCilindro,
    regraNaoJogoDeAneis,
    regraSemTermosExcluidos([
      "junta",
      "juntas",
      "biela",
    ]),
  ],
  extrator: criarExtratorMedidas(MEDIDAS.PISTAO_OU_ANEL),
  chaveGrupo: (extracao) => extracao,
};
