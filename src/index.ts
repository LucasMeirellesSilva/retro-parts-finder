import { chromium } from "playwright";

import executarBusca from "./main/executarBusca.js";
import { GrupoMotocicletas } from "./main/tipos.js";
import { buscaPistaoComAnel } from "./config_buscas/pistao.js";

// Hardcode temporário enquanto não há API
const grupoRd125: GrupoMotocicletas = {
  nome: "RD 125 RDZ 125",
  motocicletas: [
    {
      marca: "Yamaha",
      modelo: "RD 125",
      versoes: [{ anos: [] }],
    },
    {
      marca: "Yamaha",
      modelo: "RDZ 125",
      versoes: [
        { anos: [] }, 
        { alias: "RDZ 125 II", anos: [] }
      ],
    },
  ],
};

const context = await chromium.launchPersistentContext("./scraping-ml", {
  headless: false,
});

const page = context.pages()[0] ?? (await context.newPage());

try {
  const resultado = await executarBusca({
    page,
    grupoMotocicletas: grupoRd125,
    configuracao: buscaPistaoComAnel,
  });

  console.log("Total encontrados:", resultado.filtrados.length);
  resultado.filtrados.forEach((produto, index) => {
    console.log(`\n#${index + 1}`, produto.titulo, `R$ ${produto.preco}`);
  });
} finally {
  console.log("\nPressione ENTER para fechar...");
  process.stdin.resume();
  process.stdin.once("data", async () => {
    await context.close();
    process.exit(0);
  });
}
