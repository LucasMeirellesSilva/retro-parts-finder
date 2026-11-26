import { ConfiguracaoBusca } from "../main/tipos.js";
import { regraPesquisa, regraPossuiIdentificadorBalancim, regraPossuiTipoValvula, regraSemTermosExcluidos } from "../main/regras.js";
import { ExtracaoBalancim, extrairBalancim } from "../extratores/balancins.js";

const termosExcluidosBalancim = [
    "eixo"
]

export const buscaBalamcimA : ConfiguracaoBusca<ExtracaoBalancim> = {
    termoPesquisa: "balancim",
    regras: [
        regraPesquisa,
        regraSemTermosExcluidos(termosExcluidosBalancim),
        regraPossuiIdentificadorBalancim("A")
    ],
    extrator: extrairBalancim
}

export const buscaBalamcimB: ConfiguracaoBusca<ExtracaoBalancim> = {
    termoPesquisa: "balancim",
    regras: [
        regraPesquisa,
        regraSemTermosExcluidos(termosExcluidosBalancim),
        regraPossuiIdentificadorBalancim("B")
    ],
    extrator: extrairBalancim
}

export const buscaBalamcimC : ConfiguracaoBusca<ExtracaoBalancim> = {
    termoPesquisa: "balancim",
    regras: [
        regraPesquisa,
        regraSemTermosExcluidos(termosExcluidosBalancim),
        regraPossuiIdentificadorBalancim("C")
    ],
    extrator: extrairBalancim
}

export const buscaBalancimAdmissao : ConfiguracaoBusca<ExtracaoBalancim> = {
    termoPesquisa: "balancim",
    regras: [
        regraPesquisa,
        regraSemTermosExcluidos(termosExcluidosBalancim),
        regraPossuiTipoValvula("admissao")
    ],
    extrator: extrairBalancim
}

export const buscaBalancimEscape : ConfiguracaoBusca<ExtracaoBalancim> = {
    termoPesquisa: "balancim",
    regras: [
        regraPesquisa,
        regraSemTermosExcluidos(termosExcluidosBalancim),
        regraPossuiTipoValvula("escape")
    ],
    extrator: extrairBalancim
}
