import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import chromium from "@sparticuz/chromium";
import puppeteer, { TimeoutError } from "puppeteer-core";
import { preview } from "vite";

const dist = "dist";
const shell = await readFile(join(dist, "index.html"), "utf8");
const mount = '<div id="root"></div>';
if (!shell.includes(mount)) throw new Error("Expected a fresh Vite build with an empty React root");

const server = await preview({
  configFile: false,
  build: { outDir: dist },
  preview: { host: "127.0.0.1", port: 0, open: false },
});
const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
let browser;
try {
  const executablePath = process.env.CHROMIUM_PATH;
  browser = await puppeteer.launch({
    executablePath: executablePath || (await chromium.executablePath()),
    args: executablePath ? [] : chromium.args,
    headless: true,
  });
  const page = await browser.newPage();
  // Only the app and its gallery API are needed, not analytics or image downloads.
  await page.setRequestInterception(true);
  page.on("request", (request) => {
    const local = new URL(request.url()).origin === origin;
    const api = ["fetch", "xhr"].includes(request.resourceType());
    return local || api ? request.continue() : request.abort();
  });

  // Capture the home page last so /gerar starts from the unmodified SPA shell.
  for (const [route, selector, output] of [
    ["/gerar", "#root form input[name=numeroOrcamento]", "gerar.html"],
    ["/", "#root #obras img[src]", "index.html"],
  ]) {
    await page.goto(origin + route, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(selector);
    if (route === "/") {
      try {
        await page.waitForSelector('#obras:not([data-gallery-status="pending"])', {
          timeout: 20_000,
        });
      } catch (error) {
        if (!(error instanceof TimeoutError)) throw error;
        console.warn("Drive timed out; capturing the available gallery.");
      }
      const photos = await page.$$eval("#obras img", (imgs) => ({
        count: imgs.length,
        remote: imgs.some((img) => new URL(img.src).origin !== location.origin),
      }));
      console.log(
        `Gallery: ${photos.count} previews (${photos.remote ? "Drive" : "local fallback"})`,
      );
    }

    // Keep the build's original head and entry script, not browser-injected tags.
    const root = await page.$eval("#root", (el) => el.outerHTML);
    const file = join(dist, output);
    const html = shell.replace(mount, () => root);
    await writeFile(file, html);
    console.log(`Prerendered ${route} -> ${file}`);
  }
} finally {
  try {
    await browser?.close();
  } finally {
    await server.close();
  }
}
