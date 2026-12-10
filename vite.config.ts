import { defineConfig, loadEnv } from "vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { renderNotFound, renderPage, renderResearchRedirect, routes } from "./src/render";
import { researchRedirects } from "./src/content/research";
import { productionOrigin } from "./src/seo";

const project = dirname(fileURLToPath(import.meta.url));
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, project, "");
  const isCloudflare = env.CF_PAGES === "1" || Boolean(env.CF_PAGES_BRANCH);
  const indexable = command === "build" && mode === "production" &&
    (!isCloudflare || env.CF_PAGES_BRANCH === "main");
  const pages = resolve(project, ".pages", indexable ? "production" : "preview");

  const routeInputs = routes.map((route) => {
    const file = resolve(pages, route, "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderPage(route, indexable));
    return file;
  });
  const redirects = researchRedirects.map(({ from, to }) => {
    const file = resolve(pages, from, "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, renderResearchRedirect(from, to));
    return file;
  });
  const sitemap = new URL("sitemap.xml", productionOrigin).href;
  const robots = "User-agent: *\nAllow: /\n" + (indexable ? "Sitemap: " + sitemap + "\n" : "");

  return {
    root: pages,
    base: "./",
    appType: "mpa",
    publicDir: resolve(project, "public"),
    resolve: { alias: { "/@site": resolve(project, "src") } },
    server: { fs: { allow: [project] } },
    build: {
      outDir: resolve(project, "dist"),
      emptyOutDir: true,
      rollupOptions: { input: [...routeInputs, ...redirects] },
    },
    plugins: [
      {
        name: "publication-files",
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "_redirects",
            source: researchRedirects.flatMap(({ from, to }) => [
              `/${from} /${to} 301`,
              `/${from.slice(0, -1)} /${to} 301`,
            ]).join("\n") + "\n",
          });
          this.emitFile({ type: "asset", fileName: "404.html", source: renderNotFound() });
          this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });

          if (indexable) {
            const locations = routes.map((route) =>
              "<url><loc>" + new URL(route, productionOrigin).href.replaceAll("&", "&amp;") + "</loc></url>",
            ).join("\n");
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + locations + "\n</urlset>\n",
            });
          } else {
            this.emitFile({ type: "asset", fileName: "_headers", source: "/*\n  X-Robots-Tag: noindex\n" });
          }
          for (const [name, pkg] of [
            ["dm-sans", "@fontsource-variable/dm-sans"],
            ["instrument-serif", "@fontsource/instrument-serif"],
          ]) {
            this.emitFile({
              type: "asset",
              fileName: "licenses/" + name + ".txt",
              source: readFileSync(resolve(project, "node_modules", pkg, "LICENSE"), "utf8"),
            });
          }
        },
      },
    ],
  };
});
