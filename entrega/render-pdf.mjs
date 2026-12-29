import { createRequire } from "node:module";
import { readdirSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Carga Playwright desde el proyecto o desde la caché de `npx playwright`.
const require = createRequire(import.meta.url);
function loadPlaywright() {
  try {
    return require("playwright");
  } catch {
    // sigue con la búsqueda en la caché de npx
  }
  const cache = path.join(homedir(), ".npm", "_npx");
  if (existsSync(cache)) {
    for (const entry of readdirSync(cache)) {
      const candidate = path.join(cache, entry, "node_modules", "playwright");
      if (existsSync(candidate)) {
        try {
          return require(candidate);
        } catch {
          // prueba con la siguiente carpeta
        }
      }
    }
  }
  throw new Error(
    "No se encontró Playwright. Instala las dependencias con `npm install` o ejecuta `npx playwright install chromium`.",
  );
}

const { chromium } = loadPlaywright();
const dir = import.meta.dirname;
const input = path.join(dir, "resumen-portafolio.html");
const output = path.join(
  dir,
  "Resumen_Portafolio_Digital_Arquitectura_del_Computador.pdf",
);

const headerTemplate = `
  <div style="width:100%; box-sizing:border-box; padding:0 2.54cm; margin:0; font-family:'Liberation Serif','Times New Roman',serif; font-size:12pt; line-height:1; text-align:right; color:#000;">
    <span class="pageNumber"></span>
  </div>`;

const browser = await chromium.launch({ channel: "chromium" });
const page = await browser.newPage();
await page.goto(pathToFileURL(input).href, { waitUntil: "networkidle" });
await page.emulateMedia({ media: "print" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: output,
  format: "A4",
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate,
  footerTemplate: "<div></div>",
  margin: { top: "2.54cm", bottom: "2.54cm", left: "2.54cm", right: "2.54cm" },
});
await browser.close();
console.log(`PDF generado: ${output}`);
