import { renderToStaticMarkup } from "react-dom/server";
import { Layout, urlFrom } from "./components/Layout";
import { Home } from "./components/Home";
import { Technology } from "./components/Technology";
import { technology } from "./content/technology";
import { ResearchIndex, ResearchLandscape, Article } from "./components/Research";
import { company, home } from "./content/site";
import { studies, researchArchive } from "./content/research";
import { landscape, landscapeRoute } from "./content/landscape";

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
export function renderPage(route: string, siteUrl?: string) {
  const to = urlFrom(route);
  const study = studies.find(
    (entry) => route === "research/" + entry.slug + "/",
  );
  const isTechnology = route === "technology/";
  const isLandscape = route === landscapeRoute;
  const page = isTechnology ? "technology" : route ? "research" : "home";
  const publication = isLandscape
    ? { title: landscape.title, description: landscape.intro[1] }
    : researchArchive;
  const metadata = isTechnology ? technology : route ? publication : {
    title: home.hero.title + " " + home.hero.emphasis,
    description: home.hero.intro,
  };
  const heading = study?.title ?? metadata.title;
  const title = escape(heading.endsWith(company.name) ? heading : heading + " | " + company.name);
  const description = escape(study?.summary ?? metadata.description);
  const fullUrl = siteUrl && new URL(route, siteUrl).href;
  const imagePath = "media/identity/social.jpg";
  const image = siteUrl ? new URL(imagePath, siteUrl).href : to(imagePath);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.description,
    ...(siteUrl && { url: siteUrl }),
  };
  const body = renderToStaticMarkup(
    <Layout route={route}>
      {study ? (
        <Article study={study} to={to} />
      ) : isTechnology ? (
        <Technology to={to} />
      ) : isLandscape ? (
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
<title>${title}</title><meta name="description" content="${description}">
<meta property="og:site_name" content="Raven Bionics"><meta property="og:type" content="${study ? "article" : "website"}"><meta property="og:title" content="${title}">
<meta property="og:description" content="${description}"><meta property="og:image" content="${escape(image)}"><meta name="twitter:card" content="summary_large_image">
${fullUrl ? '<link rel="canonical" href="' + escape(fullUrl) + '"><meta property="og:url" content="' + escape(fullUrl) + '">' : ""}
<link rel="icon" href="${to("media/identity/favicon.svg")}" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>
<script type="module" src="/@site/client.ts"></script></head><body data-page="${page}">${body}</body></html>`;
}

export function renderResearchRedirect(from: string, destination: string, siteUrl: string) {
  const target = escape(urlFrom(from)(destination));
  const canonical = escape(new URL(destination, siteUrl).href);
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Publication moved | ${escape(from)}</title><meta name="robots" content="noindex">
<link rel="canonical" href="${canonical}"><meta http-equiv="refresh" content="0;url=${target}">
</head><body><main id="main"><h1>Publication moved</h1><p><a href="${target}">Continue to the consolidated publication</a></p></main></body></html>`;
}
