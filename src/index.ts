import { chromium } from "playwright";
import { createInterface } from "node:readline/promises";

import executarBusca from "./main/executarBusca.js";
import { GrupoMotocicletas } from "./main/tipos.js";
import { formatarMedida } from "./extratores/medidas.js";
import { buscaPistaoComAnel } from "./config_buscas/pistao.js";
import { Ordenacao } from "./main/gerarUrl.js";
import ordenarProdutos from "./main/ordenarProdutos.js";
import { buscaParalamaDianteiro } from "./config_buscas/paralama.js";
import { buscaAneis } from "./config_buscas/anel.js";

function formatarNomeGrupo(grupo: string): string {
  if (/^(?:STD|null|\d{3})$/.test(grupo)) {
    return formatarMedida(grupo);
  }

  return grupo.replaceAll("_", " ");
}

async function aguardarConfirmacaoFechamento(mensagem: string): Promise<void> {
  const readline = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    await readline.question(mensagem);
  } finally {
    readline.close();
  }
}

// Hardcode temporário enquanto não há API
const grupoAgrales: GrupoMotocicletas = {
  nome: "XLX 350",
  motocicletas: [
    {
      marca: "Honda",
      modelo: "XLX 350",
      versoes: [{ anos: [] }],
    },
    // {
    //   marca: "Yamaha",
    //   modelo: "RDZ 135",
    //   versoes: [
    //     { anos: [] },
    //     // { alias: "RDZ 125 II", anos: [] }
    //   ],
    // },
  ],
};

const context = await chromium.launchPersistentContext("./scraping-ml", {
  executablePath: "/usr/bin/brave-browser",
  headless: false,
});

await context.addInitScript(() => {
  Object.defineProperty(Navigator.prototype, "webdriver", {
    get() {
      return false;
    },
    configurable: true,
  });
});

const page = context.pages()[0] ?? (await context.newPage());

try {
  const resultado = await executarBusca({
    page,
    grupoMotocicletas: grupoAgrales,
    configuracao: buscaPistaoComAnel,
    grupo: "STD",
    ordenacao: Ordenacao.RELEVANCIA,
  });

  console.log("Total encontrados:", resultado.filtrados.length);
  const ordenacao = resultado.ordenacao ?? Ordenacao.MENOR_PRECO;

  const grupos = Object.entries(resultado.grupos ?? {})
    .filter(([, produtos]) => produtos.length > 0)
    .sort(([grupoA], [grupoB]) =>
      grupoA.localeCompare(grupoB, "pt-BR", {
        numeric: true,
        sensitivity: "base",
      }),
    );

  if (grupos.length > 0) {
    for (const [grupo, produtos] of grupos) {
      console.log(`\nGrupo ${formatarNomeGrupo(grupo)}:`);
      ordenarProdutos(produtos, ordenacao).forEach((produto, index) => {
        console.log(`\n#${index + 1}`, produto.titulo, `\nR$ ${produto.preco}`);
      });
    }
  } else {
    ordenarProdutos(resultado.filtrados, ordenacao).forEach(
      (produto, index) => {
        console.log(`\n#${index + 1}`, produto.titulo, `\nR$ ${produto.preco}`);
      },
    );
  }

  const mensagem =
    resultado.filtrados.length === 0
      ? "\nNenhum resultado encontrado. Pressione ENTER para fechar..."
      : "\nBusca concluída. Pressione ENTER para fechar...";
  await aguardarConfirmacaoFechamento(mensagem);
} finally {
  try {
    await Promise.all(
      context
        .pages()
        .filter((pagina) => !pagina.isClosed())
        .map((pagina) => pagina.close()),
    );
  } finally {
    await context.close();
  }
}
