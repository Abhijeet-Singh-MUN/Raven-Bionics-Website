import {
  metrics,
  researchArchive,
  researchAuthor,
  researchCategories,
  studies,
  type ResearchGroup,
  type Study,
} from "../content/research";
import { landscape, landscapeRoute } from "../content/landscape";
import { Arrow, Kicker, type LinkTo } from "./Layout";

const studyLabels: Record<ResearchGroup, string> = {
  "technical-proof": "Experimental study",
  "research-articles": "Research article",
  "engineering-notes": "Engineering note",
  perspectives: "Research perspective",
};
const formatDate = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

function PublicationDate({ date }: { date: string }) {
  return <time dateTime={date}>{formatDate.format(new Date(date))}</time>;
}

export function StudyList({
  to,
  group,
  featured = false,
}: {
  to: LinkTo;
  group?: ResearchGroup;
  featured?: boolean;
}) {
  const visible = studies.filter((study) =>
    featured ? study.featured : study.group === group,
  );
  if (!featured) {
    visible.sort((a, b) => (b.original.date ?? "").localeCompare(a.original.date ?? ""));
  }

  return (
    <div className="study-list">
      {visible.map((study) => (
        <article key={study.slug}>
          <a href={to("research/" + study.slug + "/")} className="study-row">
            <div className="study-id">
              <span className="study-category">{studyLabels[study.group]}</span>
              {study.original.date && (
                <span className="study-date"><PublicationDate date={study.original.date} /></span>
              )}
            </div>
            <div>
              <h3>{study.title}</h3>
              <p>{study.summary}</p>
            </div>
            <span className="round-arrow"><Arrow diagonal /></span>
          </a>
        </article>
      ))}
    </div>
  );
}

export function ResearchIndex({ to }: { to: LinkTo }) {
  return (
    <div className="section-light archive pad-section">
      <div className="shell">
        <a className="back-link" href={to("#from-the-lab")}>← From the Lab</a>
        <header className="archive-intro">
          <Kicker>Research archive</Kicker>
          <h1>{researchArchive.title}</h1>
          <div className="editorial-copy">
            {researchArchive.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </header>
        <nav className="research-categories" aria-label="Research categories">
          {researchCategories.map(({ id, label }) => (
            <a key={id} href={"#" + id}>{label} <span aria-hidden="true">↓</span></a>
          ))}
        </nav>
        {researchCategories.map(({ id, label, description }) => (
          <section key={id} id={id} aria-labelledby={id + "-title"} className="archive-group">
            <h2 id={id + "-title"} className="archive-group-title">{label}</h2>
            <p className="category-description">{description}</p>
            {id === "research-landscape" ? (
              <a className="text-link landscape-link" href={to(landscapeRoute)}>
                Browse the literature collection <Arrow />
              </a>
            ) : <StudyList to={to} group={id} />}
          </section>
        ))}
      </div>
    </div>
  );
}

export function ResearchLandscape({ to }: { to: LinkTo }) {
  return (
    <div className="section-light archive landscape pad-section">
      <div className="shell">
        <a className="back-link" href={to("research/#research-landscape")}>← Research archive</a>
        <header className="archive-intro">
          <h1>{landscape.title}</h1>
          <div className="editorial-copy">
            {landscape.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </header>
        {landscape.areas.map(({ title, papers }, index) => (
          <section className="archive-group" key={title} aria-labelledby={"landscape-area-" + index}>
            <h2 id={"landscape-area-" + index} className="archive-group-title">{title}</h2>
            <ul className="literature-list">
              {papers.map(({ title, authors, venue, year, description, href }) => (
                <li key={href}>
                  <h3><a href={href}>{title} <Arrow diagonal /></a></h3>
                  <p className="literature-source">{authors} · {venue} · {year}</p>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function ResultsTable() {
  return (
    <div className="table-wrap">
      <table>
        <caption>Application measurements</caption>
        <thead>
          <tr>
            <th scope="col">Measurement</th>
            <th scope="col">Baseline</th>
            <th scope="col">Version 6</th>
          </tr>
        </thead>
        <tbody>
          {metrics.map((metric) => (
            <tr key={metric.label}>
              <th scope="row">{metric.label} <small>({metric.unit})</small></th>
              <td>{metric.before}</td>
              <td>{metric.after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Block = Study["sections"][number]["blocks"][number];

function PublicationBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "emphasis":
      return <p><strong>{block.text}</strong></p>;
    case "list":
      return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    case "sequence":
      return (
        <ol className="publication-sequence" aria-label="Control architecture sequence" role="list">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ol>
      );
    case "measurements":
      return <ResultsTable />;
  }
}

const originalLabels = {
  article: "Read the full article on LinkedIn",
  update: "View the original development update on LinkedIn",
  perspective: "Read the original perspective on LinkedIn",
};

export function Article({ study, to }: { study: Study; to: LinkTo }) {
  const category = researchCategories.find(({ id }) => id === study.group)!;
  const categoryUrl = to("research/#" + category.id);

  return (
    <article className="article section-light">
      <div className="shell">
        <a className="back-link" href={categoryUrl}>← {category.label}</a>
        <header className="article-heading">
          <Kicker>{studyLabels[study.group]}</Kicker>
          <h1>{study.title}</h1>
          <p>{study.summary}</p>
          <div className="publication-byline">
            <a href={researchAuthor.profile} rel="author">{researchAuthor.name}</a>
            <span>{researchAuthor.affiliation}</span>
          </div>
          {study.original.date && (
            <div className="meta publication-date">
              Originally published <PublicationDate date={study.original.date} />
            </div>
          )}
          {study.original.kind === "article" && (
            <p className="publication-edition">Condensed website edition of the original LinkedIn publication.</p>
          )}
        </header>
        {study.figure && (
          <figure className="article-figure">
            <a className="article-image-link" href={to(study.figure.src)}>
              <img
                src={to(study.figure.src)}
                alt={study.figure.alt}
                width={study.figure.width}
                height={study.figure.height}
              />
            </a>
            <figcaption>{study.figure.caption}</figcaption>
          </figure>
        )}
        <div className="article-body">
          {study.sections.map(({ heading, blocks }) => (
            <section key={heading ?? "introduction"}>
              {heading && <h2>{heading}</h2>}
              {blocks.map((block) => (
                <PublicationBlock
                  key={"text" in block ? block.text : block.type}
                  block={block}
                />
              ))}
            </section>
          ))}
          <p className="original-publication">
            <a className="text-link" href={study.original.href}>
              {originalLabels[study.original.kind]} <Arrow />
            </a>
          </p>
          <a href={categoryUrl} className="text-link">Return to {category.label} <Arrow /></a>
        </div>
      </div>
    </article>
  );
}
