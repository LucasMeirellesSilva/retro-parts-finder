import { ConfiguracaoBusca } from "../main/tipos.js";
import { regraPesquisa, regraSemTermosExcluidos } from "../main/regras.js";

const termosExcluidosSupPainel = [
  "amortizador",
  "retentor",
  "coxim",
  "lampada",
  "retentor",
  "engrenagem",
  "borracha",
  "travas",
  "tacometro",
  "conta",
  "giro",
  "contagiro",
  "farol",
  "caixa",
  "direcao",
  "freio"
];

export const buscaSuportePainel: ConfiguracaoBusca = {
  termoPesquisa: "suporte do painel",
  regras: [
    regraPesquisa,
    regraSemTermosExcluidos([...termosExcluidosSupPainel]),
  ],
};
