import { ConfiguracaoBusca } from "../main/tipos.js";
import { regraPesquisa, regraSemTermosExcluidos } from "../main/regras.js";

const termosExcluidosParalama = ["suporte", "coxim"];

export const buscaParalamaDianteiro: ConfiguracaoBusca = {
  termoPesquisa: "paralama dianteiro",
  regras: [
    regraPesquisa,
    regraSemTermosExcluidos([
      ...termosExcluidosParalama,
      "traseiro",
      "traseira",
      "tras",
    ]),
  ],
};

export const buscaParalamaTraseiro: ConfiguracaoBusca = {
  termoPesquisa: "paralama traseiro",
  regras: [
    regraPesquisa,
    regraSemTermosExcluidos([
      ...termosExcluidosParalama,
      "dianteiro",
      "dianteira",
      "diant",
    ]),
  ],
};
