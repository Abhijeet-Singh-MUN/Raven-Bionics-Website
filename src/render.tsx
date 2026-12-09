import { renderToStaticMarkup } from "react-dom/server";
import { Layout, urlFrom } from "./components/Layout";
import { Home } from "./components/Home";
import { Technology } from "./components/Technology";
import { technology } from "./content/technology";
import { ResearchIndex, Article } from "./components/Research";
import { company, home } from "./content/site";
import { studies, researchArchive } from "./content/research";

export const routes = [
  "",
  "technology/",
  "research/",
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
  const page = isTechnology ? "technology" : route ? "research" : "home";
  const heading = study?.title ?? (isTechnology ? technology.title : route
    ? researchArchive.title
    : home.hero.title + " " + home.hero.emphasis);
  const title = escape(heading.endsWith(company.name) ? heading : heading + " | " + company.name);
  const description = escape(study?.summary ?? (isTechnology ? technology.description : route
    ? researchArchive.description
    : home.hero.intro));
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
