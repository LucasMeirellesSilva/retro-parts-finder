import { ConfiguracaoBusca } from "../main/tipos.js";
import {
  detectarPresencaJanelas,
  PresencaJanelas,
} from "../detectores/presencaJanelas.js";
import { regraPesquisa } from "../main/regras.js";

export const buscaCamisaCilindro: ConfiguracaoBusca<PresencaJanelas> = {
  termoPesquisa: "camisa cilindro",
  regras: [
    regraPesquisa,
  ],
  extrator: (titulo): PresencaJanelas[] => [detectarPresencaJanelas(titulo)],
  chaveGrupo: (presenca) =>
    presenca === "com" ? "Com Janelas" : "Sem Janelas",
};
