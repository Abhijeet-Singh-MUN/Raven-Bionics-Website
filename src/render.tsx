import { renderToStaticMarkup } from "react-dom/server";
import { Layout, urlFrom } from "./components/Layout";
import { Home } from "./components/Home";
import { Technology } from "./components/Technology";
import { ResearchIndex, ResearchLandscape, Article } from "./components/Research";
import { company } from "./content/site";
import { researchAuthor, studies } from "./content/research";
import { landscapeRoute } from "./content/landscape";
import { pageMetadata, productionOrigin } from "./seo";

export const routes = [
  "",
  "technology/",
  "research/",
  landscapeRoute,
  ...studies.map((study) => "research/" + study.slug + "/"),
];

const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

function getMetadataTags(route: string, study: (typeof studies)[number] | undefined) {
  const { title, description, canonical, image, category, structuredData } = pageMetadata(route, study);
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:type" content={study ? "article" : "website"} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image.url} />
      <meta property="og:image:type" content={image.type} />
      <meta property="og:image:width" content={String(image.width)} />
      <meta property="og:image:height" content={String(image.height)} />
      <meta property="og:image:alt" content={image.alt} />
      {study && <meta property="article:author" content={researchAuthor.profile} />}
      {category && <meta property="article:section" content={category} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image.url} />
      <meta name="twitter:image:alt" content={image.alt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>,
  );
}

export function renderPage(route: string, indexable: boolean) {
  const to = urlFrom(route);
  const study = studies.find((entry) => route === "research/" + entry.slug + "/");
  const isTechnology = route === "technology/";
  const page = isTechnology ? "technology" : route ? "research" : "home";
  const body = renderToStaticMarkup(
    <Layout route={route}>
      {study ? (
        <Article study={study} to={to} />
      ) : isTechnology ? (
        <Technology to={to} />
      ) : route === landscapeRoute ? (
        <ResearchLandscape to={to} />
      ) : route ? (
        <ResearchIndex to={to} />
      ) : (
        <Home to={to} />
      )}
    </Layout>,
  );
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0c1d17">
${indexable ? "" : '<meta name="robots" content="noindex">'}
${getMetadataTags(route, study)}
<link rel="icon" href="${to("media/identity/favicon.svg")}" type="image/svg+xml">
<script type="module" src="/@site/client.ts"></script></head><body data-page="${page}">${body}</body></html>`;
}

export function renderResearchRedirect(from: string, destination: string) {
  const target = escape(urlFrom(from)(destination));
  const canonical = escape(new URL(destination, productionOrigin).href);
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Publication moved | ${escape(from)}</title><meta name="robots" content="noindex">
<link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0;url=${target}">
</head><body><main id="main"><h1>Publication moved</h1><p><a href="${target}">Continue to the consolidated publication</a></p></main></body></html>`;
}

export function renderNotFound() {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><meta name="theme-color" content="#0c1d17"><title>Page not found | Raven Bionics</title>
<style>body { margin: 0; background: #f7f2e8; color: #202d22; font: 1rem/1.6 system-ui, sans-serif; } main { margin: 10vh auto; max-width: 36rem; padding: 1.5rem; } a { color: #745125; } a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }</style>
</head><body><main id="main"><p>Raven Bionics</p><h1>Page not found</h1>
<p>The address may have changed. Visit the <a href="/">homepage</a> or browse the <a href="/research/">Research Archive</a>.</p></main></body></html>`;
}
