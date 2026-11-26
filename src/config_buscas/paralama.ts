import { ConfiguracaoBusca } from "../main/tipos.js";
import { regraPesquisa, regraSemTermosExcluidos } from "../main/regras.js";

const termosExcluidosParalama = ["suporte", "coxim"];

export const buscaParalamaDianteiro: ConfiguracaoBusca = {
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
