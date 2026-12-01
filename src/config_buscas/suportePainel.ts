import { ConfiguracaoBusca } from "../main/tipos.js";
import { regraPesquisa, regraSemTermosExcluidos } from "../main/regras.js";

const termosExcluidosSupPainel = ["amortizador"];

export const buscaSuportePainel: ConfiguracaoBusca = {
  termoPesquisa: "suporte do painel",
  regras: [regraPesquisa, regraSemTermosExcluidos([...termosExcluidosSupPainel])],
};
