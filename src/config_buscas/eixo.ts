import { ConfiguracaoBusca } from "../main/tipos.js";
import { regraPesquisa, regraSemTermosExcluidos } from "../main/regras.js";

export const buscaEixoPrimario: ConfiguracaoBusca = {
  termoPesquisa: "eixo primario",
  regras: [
    regraPesquisa,
    regraSemTermosExcluidos([
      "secundario",
      "pinhao",
      "movida",
      "mola",
      "freio",
      "pedal"
    ]),
  ],
};

export const buscaEixoSecundario: ConfiguracaoBusca = {
  termoPesquisa: "eixo secundario",
  regras: [
    regraPesquisa,
    regraSemTermosExcluidos([
      "primario",
      "mola",
      "freio",
      "pedal"
    ]),
  ],
};

export const buscaEixoPedal: ConfiguracaoBusca = {
  termoPesquisa: "eixo pedal",
  regras: [
    regraPesquisa,
    regraSemTermosExcluidos([
      "primario",
      "secundario",
      "pinhao",
      "mola",
      "cambio",
      "freio",
    ]),
  ],
};

