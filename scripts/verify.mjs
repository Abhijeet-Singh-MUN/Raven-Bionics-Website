import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
function descendants(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? descendants(path) : [path];
  });
}
const files = descendants(dist);
const pages = files.filter((file) => file.endsWith(".html") && file !== join(dist, "404.html"));
const canonicalPages = pages.filter((page) =>
  !readFileSync(page, "utf8").includes('name="robots" content="noindex"'),
);
const mount = new URL("https://example.test/preview/raven/");
function checkReference(reference, pageUrl) {
  const url = new URL(reference.replaceAll("&amp;", "&"), pageUrl);
  if (url.origin !== mount.origin) return;
  assert.ok(
    url.pathname.startsWith(mount.pathname),
    "Reference escapes the hosting subdirectory: " + url.href,
  );
  let dest = join(
    dist,
    decodeURIComponent(url.pathname.slice(mount.pathname.length)),
  );
  if (url.pathname.endsWith("/")) dest = join(dest, "index.html");
  assert.ok(existsSync(dest), "Missing target: " + url.href);
  if (url.hash && dest.endsWith(".html")) {
    const id = decodeURIComponent(url.hash.slice(1));
    assert.ok(
      readFileSync(dest, "utf8").includes('id="' + id + '"'),
      "Missing fragment: " + url.href,
    );
  }
}
test("every static page works from a hosting subdirectory", () => {
  assert.ok(pages.length >= 4);
  const titles = new Set();
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    const url = new URL(
      relative(dist, page)
        .split(sep)
        .join("/")
        .replace(/index\.html$/, ""),
      mount,
    );
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), "Unique title on " + url);
    titles.add(title);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
    assert.ok(html.includes('<main id="main"'));
    assert.ok(html.includes('rel="canonical"'));
    for (const match of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g))
      checkReference(match[1], url);
    for (const match of html.matchAll(/\s(?:imagesrcset|srcset)="([^"]+)"/gi)) {
      for (const candidate of match[1].split(","))
        checkReference(candidate.trim().split(/\s+/)[0], url);
    }
  }
});
test("sitemap, canonical addresses and published social image agree", () => {
  const xml = readFileSync(join(dist, "sitemap.xml"), "utf8");
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(new Set(locations).size, canonicalPages.length);
  for (const page of canonicalPages) {
    const html = readFileSync(page, "utf8");
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
    assert.ok(locations.includes(canonical));
    const image = html.match(/property="og:image" content="([^"]+)"/)[1];
    assert.equal(new URL(image).origin, new URL(canonical).origin);
  }
  assert.ok(existsSync(join(dist, "media/identity/social.jpg")));
  const root = locations.find((url) => !url.includes("/research/"));
  assert.ok(
    root &&
      readFileSync(join(dist, "robots.txt"), "utf8").includes(
        new URL("sitemap.xml", root).href,
      ),
  );
});
test("case-study endpoints match medians of the four published records per version", () => {
  const csv = readFileSync(join(dist, "media/research/frame-rates.csv"), "utf8")
    .trim()
    .split(/\r?\n/);
  assert.equal(csv.length, 29);
  const header = csv.shift().split(",");
  const valueIndex = header.findIndex((col) => col.includes("fps"));
  assert.ok(valueIndex >= 0);
  const groups = new Map();
  for (const row of csv) {
    const fields = row.split(",").map((field) => field.replace(/^"|"$/g, ""));
    const values = groups.get(fields[0]) || [];
    values.push(Number(fields[valueIndex]));
    groups.set(fields[0], values);
  }
  assert.equal(groups.size, 7);
  const medians = new Map(
    [...groups.entries()].map(([version, values]) => {
      assert.equal(values.length, 4);
      values.sort((a, b) => a - b);
      return [version, ((values[1] + values[2]) / 2).toFixed(2)];
    }),
  );
  const page = readFileSync(
    join(dist, "research/incremental-computation/index.html"),
    "utf8",
  );
  for (const endpoint of [medians.get("baseline-original"), medians.get("v6")])
    assert.ok(page.includes("<td>" + endpoint + "</td>"));
});

test("favicon preserves approved paths", () => {
  const identity = join(dist, "media/identity");
  const master = readFileSync(join(identity, "perched-raven.svg"), "utf8");
  const favicon = readFileSync(join(identity, "favicon.svg"), "utf8");
  const paths = (svg) => [...svg.matchAll(/ d="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(paths(master).length > 0);
  assert.deepEqual(paths(favicon), paths(master));
});

test("Golden Woodland and the approved homepage graphics ship without comparison code", () => {
  const artifacts = files.filter((file) => /\.(html|js|css)$/.test(file));
  for (const file of artifacts) {
    const text = readFileSync(file, "utf8");
    assert.doesNotMatch(text, /raven-bionics\.theme|theme-bootstrap|theme-trigger|theme-choice|data-theme=|data-design-|design-preview|previewTheme|--seam-/, file);
  }
  for (const page of canonicalPages) {
    const html = readFileSync(page, "utf8");
    assert.ok(html.includes('name="theme-color" content="#0c1d17"'), page);
  }
  const home = readFileSync(join(dist, "index.html"), "utf8");
  assert.equal((home.match(/class="application-icon"/g) ?? []).length, 3);
  assert.match(home, /<figure class="core-concept">.*?<figcaption>Conceptual grouping<\/figcaption>/);
});

test("the archive and homepage link to the consolidated publications", () => {
  const archive = readFileSync(join(dist, "research/index.html"), "utf8");
  const home = readFileSync(join(dist, "index.html"), "utf8");
  const groups = [
    ["incremental-computation", "technical-proof"],
    ["measurable-collective-intelligence", "research-articles"],
    ["semantic-spatial-representations", "engineering-notes"],
    ["adversarial-environments", "perspectives"],
    ["intelligence-as-a-multi-body-system", "perspectives"],
    ["structuring-high-dimensional-latent-spaces", "perspectives"],
  ];
  for (const [slug, group] of groups) {
    assert.ok(archive.includes('href="../research/' + slug + '/"'));
    const article = readFileSync(join(dist, "research", slug, "index.html"), "utf8");
    assert.ok(article.includes('href="../../research/#' + group + '"'));
    assert.ok(article.includes('href="https://www.linkedin.com/in/abhijeet-singh-9aa09b190/"'));
    assert.ok(article.includes("Founder, Raven Bionics"));
  }
  const highlights = [...home.matchAll(/href="\.\/research\/([^"]+)\/" class="study-row"/g)].map((entry) => entry[1]);
  assert.deepEqual(highlights, groups.slice(0, 3).map(([slug]) => slug));
  assert.ok(archive.includes('href="#research-landscape"'));
  const literature = readFileSync(join(dist, "research/landscape/index.html"), "utf8");
  assert.equal([...literature.matchAll(/href="https:\/\/(?:doi\.org|arxiv\.org)\//g)].length, 10);
});

test("superseded publication URLs redirect to canonical editions", () => {
  const cloudflare = readFileSync(join(dist, "_redirects"), "utf8");
  const aliases = [
    ["adaptive-3d-reconstruction", "semantic-spatial-representations"],
    ["multi-agent-coordination", "measurable-collective-intelligence"],
  ];
  for (const [slug, target] of aliases) {
    const legacy = "/research/" + slug;
    const canonical = "/research/" + target + "/";
    assert.ok(cloudflare.includes(legacy + "/ " + canonical + " 301"));
    assert.ok(cloudflare.includes(legacy + " " + canonical + " 301"));
    const html = readFileSync(join(dist, legacy.slice(1), "index.html"), "utf8");
    assert.ok(html.includes('name="robots" content="noindex"'));
    assert.ok(html.includes('http-equiv="refresh" content="0;url=../..' + canonical + '"'));
  }
});

test("production pages share canonical search and social metadata", () => {
  const origin = "https://ravenbionics.com";
  const descriptions = new Set();
  assert.equal(existsSync(join(dist, "_headers")), false, "production must not have a preview robots header");
  for (const file of canonicalPages) {
    const html = readFileSync(file, "utf8");
    const route = relative(dist, file).split(sep).join("/").replace(/index\.html$/, "");
    const canonical = origin + "/" + route;
    const property = (name) => html.match(new RegExp('<meta property="' + name + '" content="([^"]+)"/>'))?.[1];
    const meta = (name) => html.match(new RegExp('<meta name="' + name + '" content="([^"]+)"/>'))?.[1];
    assert.ok(html.includes('rel="canonical" href="' + canonical + '"'));
    assert.equal(property("og:url"), canonical);
    assert.ok(property("og:title"));
    assert.ok(meta("description"));
    descriptions.add(meta("description"));
    assert.equal(property("og:description"), meta("description"));
    assert.equal(meta("twitter:description"), meta("description"));
    assert.equal(meta("twitter:card"), "summary_large_image");
    for (const tag of ["og:image:width", "og:image:height"]) assert.ok(Number(property(tag)) > 0);
    assert.ok(property("og:image:alt"));
    assert.equal(meta("twitter:image:alt"), property("og:image:alt"));
    assert.equal(meta("twitter:image"), property("og:image"));
    const image = new URL(property("og:image"));
    assert.equal(image.origin, origin);
    assert.ok(existsSync(join(dist, image.pathname.slice(1))));
    assert.match(property("og:image:type"), /^image\/(?:jpeg|png)$/);

    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    const entities = new Map(schema["@graph"].map((entity) => [entity["@type"], entity]));
    const org = entities.get("Organization");
    const site = entities.get("WebSite");
    const page = entities.get("WebPage") ?? entities.get("CollectionPage");
    assert.equal(schema["@context"], "https://schema.org");
    assert.equal(org["@id"], origin + "/#organization");
    assert.equal(org.logo, origin + "/media/identity/perched-raven.svg");
    assert.equal(site.publisher["@id"], org["@id"]);
    assert.equal(page["@id"], canonical + "#webpage");
    assert.equal(page.isPartOf["@id"], site["@id"]);

    if (route) {
      const trail = entities.get("BreadcrumbList");
      assert.equal(page.breadcrumb["@id"], trail["@id"]);
      assert.equal(trail.itemListElement[0].item, origin + "/");
      assert.equal(trail.itemListElement.at(-1).item, canonical);
      assert.deepEqual(trail.itemListElement.map((item) => item.position),
        trail.itemListElement.map((_, index) => index + 1));
    }
    const article = entities.get("Article");
    const author = entities.get("Person");
    if (article) {
      assert.equal(property("og:type"), "article");
      assert.equal(author.name, "Abhijeet Singh");
      assert.equal(article.author["@id"], author["@id"]);
      assert.equal(author.worksFor["@id"], org["@id"]);
      assert.equal(org.founder["@id"], author["@id"]);
      assert.equal(article.publisher["@id"], org["@id"]);
      assert.equal(article.mainEntityOfPage["@id"], page["@id"]);
      assert.equal(page.mainEntity["@id"], article["@id"]);
      assert.equal(property("article:author"), author.sameAs[0]);
      assert.equal(property("article:section")?.replaceAll("&amp;", "&"), article.articleSection);
      assert.match(article.isBasedOn.url, /^https:\/\/www\.linkedin\.com\/(?:pulse|posts)\//);
      const verifiedDate = html.match(/<time dateTime="([^"]+)">/)?.[1];
      assert.equal(article.isBasedOn.datePublished, verifiedDate);
      assert.equal(article.datePublished, undefined);
      assert.equal(article.dateModified, undefined);
    } else {
      assert.equal(property("og:type"), "website");
      assert.equal(author, undefined);
    }
    if (route === "research/landscape/") {
      assert.equal(page["@type"], "CollectionPage");
      assert.equal(article, undefined);
    }
  }
  assert.equal(descriptions.size, canonicalPages.length);
});

test("the standalone Cloudflare Pages 404 is excluded from crawling and the sitemap", () => {
  const fallback = readFileSync(join(dist, "404.html"), "utf8");
  assert.match(fallback, /<h1>Page not found<\/h1>/);
  assert.match(fallback, /name="robots" content="noindex"/);
  assert.match(fallback, /href="\/research\/"/);
  assert.doesNotMatch(fallback, /rel="canonical"/);
  assert.doesNotMatch(readFileSync(join(dist, "sitemap.xml"), "utf8"), /404\.html/);
});
