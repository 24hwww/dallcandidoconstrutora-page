import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import chromium from "@sparticuz/chromium";
import puppeteer, { TimeoutError } from "puppeteer-core";
import { preview } from "vite";

const dist = "dist";
const siteUrl = "https://dallcandido.com.br";
const shell = await readFile(join(dist, "index.html"), "utf8");
const mount = '<div id="root"></div>';
if (!shell.includes(mount)) throw new Error("Expected a fresh Vite build with an empty React root");

const routeHeads = {
  "/": {
    output: "index.html",
    selector: "#root #obras img[src]",
    title: "Construtora em Forquilhinha SC | Dall' Candido",
    description:
      "Construtora em Forquilhinha SC. Casas, sobrados, reformas residenciais e comerciais e áreas gourmet em Criciúma e região. Peça um orçamento.",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    canonical: `${siteUrl}/`,
    ogDescription:
      "Casas, sobrados, reformas residenciais e comerciais e áreas gourmet em Forquilhinha, Criciúma e região. Solicite um orçamento.",
  },
  "/gerar": {
    output: "gerar.html",
    selector: "#root form input[name=numeroOrcamento]",
    title: "Gerador de orçamentos | Dall' Candido Construtora",
    description: "Ferramenta interna da Dall' Candido Construtora para gerar orçamentos em PDF.",
    robots: "noindex, nofollow",
    canonical: `${siteUrl}/gerar`,
    ogDescription: "Ferramenta interna da Dall' Candido Construtora para gerar orçamentos em PDF.",
    removeStructuredData: true,
  },
};

function escapeAttribute(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceFirst(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`Could not update ${label} in prerendered head`);
  return html.replace(pattern, () => replacement);
}

function replaceMeta(html, attr, key, content) {
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${attr}="${key}")[^>]*>`, "i");
  return replaceFirst(
    html,
    pattern,
    `<meta ${attr}="${key}" content="${escapeAttribute(content)}" />`,
    `${attr}=${key}`,
  );
}

function replaceCanonical(html, href) {
  return replaceFirst(
    html,
    /<link\b(?=[^>]*\brel="canonical")[^>]*>/i,
    `<link rel="canonical" href="${escapeAttribute(href)}" />`,
    "canonical",
  );
}

function applyRouteHead(html, route, head) {
  let output = replaceFirst(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${head.title}</title>`,
    "title",
  );
  output = replaceMeta(output, "name", "description", head.description);
  output = replaceMeta(output, "name", "robots", head.robots);
  output = replaceCanonical(output, head.canonical);
  output = replaceMeta(output, "property", "og:url", head.canonical);
  output = replaceMeta(output, "property", "og:title", head.title);
  output = replaceMeta(output, "property", "og:description", head.ogDescription);
  output = replaceMeta(output, "name", "twitter:url", head.canonical);
  output = replaceMeta(output, "name", "twitter:title", head.title);
  output = replaceMeta(output, "name", "twitter:description", head.ogDescription);

  if (head.removeStructuredData) {
    output = output.replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/i, "");
  }

  console.log(`SEO head applied for ${route}: ${head.title}`);
  return output;
}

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
  for (const route of ["/gerar", "/"]) {
    const head = routeHeads[route];
    await page.goto(origin + route, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(head.selector);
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
    const file = join(dist, head.output);
    const html = applyRouteHead(
      shell.replace(mount, () => root),
      route,
      head,
    );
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
