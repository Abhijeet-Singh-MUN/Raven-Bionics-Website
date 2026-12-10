import { landscape, landscapeRoute } from "./content/landscape";
import { researchArchive, researchAuthor, researchCategories, type Study } from "./content/research";
import { company, media } from "./content/site";
import { technology } from "./content/technology";

export const productionOrigin = new URL("https://ravenbionics.com/");

const organization = new URL("#organization", productionOrigin).href;
const website = new URL("#website", productionOrigin).href;
const founder = new URL("#founder", productionOrigin).href;

const brandedImage = {
  path: "media/identity/social.jpg",
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Portrait of a raven, the visual identity of Raven Bionics.",
};

const simulatorImage = {
  path: media.demo.poster,
  type: "image/png",
  width: media.demo.width,
  height: media.demo.height,
  alt: "The Raven Bionics simulator showing a terrain scene and sensing overlays beside an accumulated point cloud.",
};

const publicationMetadata: Record<string, { title?: string; subjects: string[] }> = {
  "incremental-computation": {
    title: "Scaling Spatial Intelligence with Incremental Computation",
    subjects: ["Incremental computation", "Adaptive 3D reconstruction", "Spatial memory"],
  },
  "measurable-collective-intelligence": {
    title: "Toward Measurable Collective Intelligence",
    subjects: ["Collective intelligence", "Multi-agent coordination", "Interpretable autonomy"],
  },
  "semantic-spatial-representations": {
    subjects: ["Spatial memory", "Semantic scene graphs", "Selective attention"],
  },
  "adversarial-environments": {
    subjects: ["Swarm behaviour", "Experimental environments", "Robotics simulation"],
  },
  "intelligence-as-a-multi-body-system": {
    subjects: ["Collective intelligence", "Multi-agent systems"],
  },
  "structuring-high-dimensional-latent-spaces": {
    subjects: ["Learned representations", "Latent spaces"],
  },
};

function pageDetails(route: string, study?: Study) {
  if (study) {
    return {
      name: publicationMetadata[study.slug]?.title ?? study.title,
      description: study.summary,
      image: study.figure?.src === simulatorImage.path ? simulatorImage : brandedImage,
    };
  }
  if (route === "technology/") {
    return { name: technology.title, description: technology.description, image: simulatorImage };
  }
  if (route === landscapeRoute) {
    return { name: landscape.title, description: landscape.intro[1], image: brandedImage };
  }
  if (route === "research/") {
    return { name: "Research Archive", description: researchArchive.description, image: brandedImage };
  }
  return {
    name: "Spatial Intelligence & Physical AI",
    description: "Independent research and development in spatial intelligence, autonomous systems, collective intelligence and experimental architectures for Physical AI.",
    image: brandedImage,
  };
}

function breadcrumbs(route: string, name: string) {
  const items = [{ name: "Home", url: productionOrigin.href }];
  if (route.startsWith("research/") && route !== "research/") {
    items.push({ name: "Research", url: new URL("research/", productionOrigin).href });
  }
  items.push({ name, url: new URL(route, productionOrigin).href });
  return items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  }));
}

export function pageMetadata(route: string, study?: Study) {
  const { name, description, image } = pageDetails(route, study);
  const canonical = new URL(route, productionOrigin).href;
  const imageUrl = new URL(image.path, productionOrigin).href;
  const pageId = canonical + "#webpage";
  const breadcrumbId = canonical + "#breadcrumbs";
  const articleId = canonical + "#article";
  const category = researchCategories.find(({ id }) => id === study?.group)?.label;
  const hasBreadcrumbs = route !== "";
  const isCollection = route === "research/" || route === landscapeRoute;

  const graph = [
    {
      "@type": "Organization",
      "@id": organization,
      name: company.name,
      url: productionOrigin.href,
      description: company.description,
      email: company.email,
      logo: new URL("media/identity/perched-raven.svg", productionOrigin).href,
      ...(study && { founder: { "@id": founder } }),
    },
    {
      "@type": "WebSite",
      "@id": website,
      url: productionOrigin.href,
      name: company.name,
      inLanguage: "en",
      publisher: { "@id": organization },
    },
    {
      "@type": isCollection ? "CollectionPage" : "WebPage",
      "@id": pageId,
      url: canonical,
      name: study?.title ?? (route ? name : company.name),
      description,
      inLanguage: "en",
      isPartOf: { "@id": website },
      ...(hasBreadcrumbs && { breadcrumb: { "@id": breadcrumbId } }),
      ...(study && { mainEntity: { "@id": articleId } }),
    },
    ...(hasBreadcrumbs ? [{
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: breadcrumbs(route, study?.title ?? name),
    }] : []),
    ...(study ? [
      {
        "@type": "Person",
        "@id": founder,
        name: researchAuthor.name,
        jobTitle: "Founder",
        worksFor: { "@id": organization },
        sameAs: [researchAuthor.profile],
      },
      {
        "@type": "Article",
        "@id": articleId,
        url: canonical,
        headline: study.title,
        description,
        inLanguage: "en",
        mainEntityOfPage: { "@id": pageId },
        author: { "@id": founder },
        publisher: { "@id": organization },
        articleSection: category,
        about: publicationMetadata[study.slug]?.subjects.map((subject) => ({
          "@type": "Thing",
          name: subject,
        })),
        isBasedOn: {
          "@type": study.original.kind === "article" ? "Article" : "SocialMediaPosting",
          url: study.original.href,
          ...(study.original.date && { datePublished: study.original.date }),
        },
        ...(study.figure && { image: {
          "@type": "ImageObject",
          url: new URL(study.figure.src, productionOrigin).href,
          width: study.figure.width,
          height: study.figure.height,
          caption: study.figure.caption,
        } }),
      },
    ] : []),
  ];

  return {
    canonical,
    title: route ? name + " | " + company.name : company.name + " | " + name,
    description,
    image: { ...image, url: imageUrl },
    category,
    structuredData: { "@context": "https://schema.org", "@graph": graph },
  };
}
