import { Page } from "playwright";
import type { Ordenacao } from "./gerarUrl.js";

export type Produto = {
  titulo: string;
  preco: string;
  link: string;
};

export type Marca = {
  nome: string;
  externalId: string;
};

export type ContextoBusca = {
  produto: Produto;
  titulo: string;
  termosObrigatorios: string[];
};

export type RegraBusca = (ctx: ContextoBusca) => boolean;
 
export type Extrator<T> = (titulo: string) => T[];

export type ChaveGrupo<T> = (extracao: T) => string;

export type ConfiguracaoBusca<T = never> = {
  id?: string;
  termoPesquisa: string;
  regras: RegraBusca[];
  extrator?: Extrator<T>;
  chaveGrupo?: ChaveGrupo<T>;
};

// export type ArgumentosPesquisa = {
//   page: Page;
//   categoria: Categoria,
//   mecanismoBusca: ConfiguracaoBusca<string>,
//   grupoMotocicletas: GrupoMotocicletas,
//   paginaAtual: number;
//   grupo?: string;
//   resultados?: {
//     filtrados: Produto[];
//     grupos: Record<string, Produto[]>;
//   };
// };

export type ResultadoExtracao<T> = {
  produto: Produto;
  extracoes: T[];
};

export type Detector<T> = (titulo: string) => T | undefined;

export type DetectorMultiplos<T> = (titulo: string) => T[];

export type Categoria = {
  nome: string;
  slug: string;
  categoriaPai?: Categoria;
};

export type VersaoMotocicleta = {
  nome?: string;
  alias?: string;
  anos: number[];
};

export type Motocicleta = {
  marca?: string;
  modelo: string;
  versoes: VersaoMotocicleta[];
};

export type GrupoMotocicletas = {
  nome: string;
  codigo?: string;
  motocicletas: Motocicleta[];
};

export type ResultadoBusca<T> = {
  filtrados: Produto[];
  resultadosExtracao?: ResultadoExtracao<T>[];
  grupos?: Record<string, Produto[]>;
  ordenacao?: Ordenacao;
};

export type ArgumentosExecucaoBusca<T> = {
  page: Page;
  grupoMotocicletas: GrupoMotocicletas;
  configuracao: ConfiguracaoBusca<T>;
  marca?: Marca;
  grupo?: string;
  paginaMaxima?: number;
  minimoResultados?: number;
  ordenacao?: Ordenacao;
};
