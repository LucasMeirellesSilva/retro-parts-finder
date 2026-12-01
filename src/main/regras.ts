import { RegraBusca } from "./tipos.js";
import normalizarTexto from "../util/normalizarTexto.js";
import { detectarIdentificadoresBalancim, IdentificadorBalancim } from "../detectores/identificadoresBalancim.js";
import { detectarPresencaChave } from "../detectores/presencaChave.js";
import { detectarTipoValvula, TipoValvula } from "../detectores/tipoValvula.js";

function primeiraOcorrencia(texto: string, palavras: string[]) {
  let menor = -1;

  for (const palavra of palavras) {
    const pos = texto.indexOf(palavra);

    if (pos !== -1 && (menor === -1 || pos < menor)) {
      menor = pos;
    }
  }

  return menor;
}

export const regraPesquisa: RegraBusca = ({ titulo, termosObrigatorios }) =>
  termosObrigatorios.every((termo) =>
    titulo.includes(normalizarTexto(termo)),
  );

export const regraPistao: RegraBusca = ({ titulo }) =>
  titulo.includes("pistao");

export const regraPresencaChaveDetectada: RegraBusca = ({ titulo }) =>
  detectarPresencaChave(titulo) !== undefined;

export const regraSemCamisaOuCilindro: RegraBusca = ({ titulo }) =>
  !["camisa", "cilindro"].some((t) => titulo.includes(t));

export const regraPistaoSemAneis: RegraBusca = ({ titulo }) => {
  const ehKit = /\bkits?\b/i.test(titulo);
  const tituloSemNegacoesDeAnel = titulo.replace(
    /\b(?:sem|s\/)\s*-?\s*an(?:el|eis|éis)\b/gi,
    "",
  );
  const temAnelAfirmativo = /\ban(?:el|eis|éis)\b/i.test(tituloSemNegacoesDeAnel);

  return !ehKit && !temAnelAfirmativo;
};

export const regraNaoJogoDeAneis: RegraBusca = ({ titulo }) => {
  const posPistao = titulo.indexOf("pistao");
  const posAnel = primeiraOcorrencia(titulo, ["anel", "aneis"]);

  return !(posPistao === -1 || (posAnel !== -1 && posAnel < posPistao));
};

export function regraSemTermosExcluidos(termos: string[]): RegraBusca {
  return ({ titulo }) => !termos.some((termo) => titulo.includes(termo));
}

export const regraAneis: RegraBusca = ({ titulo }) =>
  titulo.includes("anel") || titulo.includes("aneis");

export const regraNaoIncompleto: RegraBusca = ({ titulo }) =>
  !/\b(?:sem|s\/)\s*\w+/i.test(titulo);

export const regraJogoDeAneis: RegraBusca = ({ titulo }) => {
  const posPistao = titulo.indexOf("pistao");
  const posAnel = primeiraOcorrencia(titulo, ["anel", "aneis"]);

  return posPistao === -1 || (posAnel !== -1 && posAnel < posPistao);
};

export const regraPistaoComAneis: RegraBusca = ({ titulo }) => {
  const ehKit = /\bkits?\b/i.test(titulo);

  return (
    ehKit ||
    titulo.includes("anel") ||
    titulo.includes("aneis")
  );
};


export const regraEngrenagem: RegraBusca = ({ titulo }) =>
  titulo.includes("engrenagem");

export function regraPossuiIdentificadorBalancim(
  identificador: IdentificadorBalancim,
): RegraBusca {
  return ({ titulo }) => {
    return detectarIdentificadoresBalancim(titulo).includes(identificador);
  };
}

export function regraPossuiTipoValvula(
  tipo: TipoValvula,
): RegraBusca {
  return ({ titulo }) => {
    return detectarTipoValvula(titulo) === tipo;
  };
}