import { chromium } from "playwright";
import { createInterface } from "node:readline/promises";

import executarBusca from "./main/executarBusca.js";
import { GrupoMotocicletas, Produto } from "./main/tipos.js";
import { formatarMedida } from "./extratores/medidas.js";
import { buscaPistaoComAnel } from "./config_buscas/pistao.js";

function valorNumerico(preco: string): number {
  const normalizado = preco.trim().replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
  const valor = Number(normalizado);

  return normalizado && Number.isFinite(valor) ? valor : Number.POSITIVE_INFINITY;
}

function ordenarPorPreco(produtos: Produto[]): Produto[] {
  return [...produtos].sort((a, b) =>
    valorNumerico(a.preco) - valorNumerico(b.preco)
    || a.titulo.localeCompare(b.titulo, "pt-BR"),
  );
}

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
const grupoDt180: GrupoMotocicletas = {
  nome: "DT 180",
  motocicletas: [
    // {
    //   marca: "Yamaha",
    //   modelo: "RD 125",
    //   versoes: [{ anos: [] }],
    // },
    {
      marca: "Yamaha",
      modelo: "DT 180",
      versoes: [
        { anos: [1985, 1986, 1987, 1988] }, 
        // { alias: "RDZ 125 II", anos: [] }
      ],
    },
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
    grupoMotocicletas: grupoDt180
  ,
    configuracao: buscaPistaoComAnel
    ,
  });

  console.log("Total encontrados:", resultado.filtrados.length);

  const grupos = Object.entries(resultado.grupos ?? {})
    .filter(([, produtos]) => produtos.length > 0)
    .sort(([grupoA], [grupoB]) =>
      grupoA.localeCompare(grupoB, "pt-BR", { numeric: true, sensitivity: "base" }),
    );

  if (grupos.length > 0) {
    for (const [grupo, produtos] of grupos) {
      console.log(`\nGrupo ${formatarNomeGrupo(grupo)}:`);
      ordenarPorPreco(produtos).forEach((produto, index) => {
        console.log(`\n#${index + 1}`, produto.titulo, `\nR$ ${produto.preco}`);
      });
    }
  } else {
    ordenarPorPreco(resultado.filtrados).forEach((produto, index) => {
      console.log(`\n#${index + 1}`, produto.titulo, `\nR$ ${produto.preco}`);
    });
  }

  const mensagem = resultado.filtrados.length === 0
    ? "\nNenhum resultado encontrado. Pressione ENTER para fechar..."
    : "\nBusca concluída. Pressione ENTER para fechar...";
  await aguardarConfirmacaoFechamento(mensagem);
} finally {
  try {
    await Promise.all(
      context.pages()
        .filter((pagina) => !pagina.isClosed())
        .map((pagina) => pagina.close()),
    );
  } finally {
    await context.close();
  }
}
