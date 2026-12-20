import Link from 'next/link';
import { Fragment } from 'react';
import { ArticleToc } from '@/components/ArticleToc';
import { site } from '@/lib/site';
import type { ArticleSection, FAQ } from '@/lib/types';

type Source = { label: string; url: string; publisher?: string };
type BannerCopy = { eyebrow: string; heading: string; body: string };
type Props = {
  kind: 'Blog' | 'Research';
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  image?: string;
  keyTakeaway: string;
  sections: ArticleSection[];
  faq: FAQ[];
  methodology?: string[];
  sources: Source[];
  relatedService?: string;
  relatedArticles: { href: string; label: string }[];
  banners?: { top: BannerCopy; middle: BannerCopy; bottom: BannerCopy };
};

export function headingId(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    return href.startsWith('/') ? (
      <Link key={`${href}-${index}`} href={href}>{label}</Link>
    ) : (
      <a key={`${href}-${index}`} href={href} rel="noopener noreferrer">{label}</a>
    );
  });
}

function ArticleBanner({ eyebrow, heading, body }: { eyebrow: string; heading: string; body: string }) {
  return (
    <section className="owner-sheet-banner" data-article-banner aria-label={eyebrow}>
      <div className="article-banner-panel">
        <div className="article-banner-copy">
          <p className="article-banner-eyebrow">{eyebrow}</p>
          <h2>{heading}</h2>
          <p className="article-banner-body">{body}</p>
        </div>
        <Link className="owner-sheet-banner-button" data-banner-cta href="/contact-us">Book a free consultation</Link>
      </div>
    </section>
  );
}

export function EditorialArticle(props: Props) {
  const segment = props.kind.toLowerCase();
  const canonical = `https://${site.domain}/${segment}/${props.slug}`;
  const topBanner = props.banners?.top ?? {
    eyebrow: 'Plan the first customer win',
    heading: 'Make the first week easier to follow.',
    body: 'Bring your current onboarding steps. We will help you map the handoff, owners, and first check-in.',
  };
  const middleBanner = props.banners?.middle ?? {
    eyebrow: 'Fix the step where customers pause',
    heading: 'Trace one blocked onboarding handoff.',
    body: 'We will help your team name the gap, the owner, and the next clear step.',
  };
  const bottomBanner = props.banners?.bottom ?? {
    eyebrow: 'Apply this to your customer journey',
    heading: 'Define a support role with visible boundaries.',
    body: 'Bring one recurring workflow. We will help map the approved inputs, review owner, evidence, and escalation points.',
  };
  const toc = [
    ...props.sections.map((s) => ({ id: headingId(s.heading), label: s.heading })),
    ...(props.methodology?.length ? [{ id: 'methodology', label: 'Methodology' }] : []),
    { id: 'common-questions', label: 'Common questions' },
  ];
  const middleIndex = props.sections.length > 1 ? Math.floor(props.sections.length / 2) - 1 : -1;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: props.title,
    description: props.description,
    datePublished: props.publishedAt,
    dateModified: props.publishedAt,
    mainEntityOfPage: canonical,
    author: { '@type': 'Organization', name: `${site.name} Editorial Team` },
    publisher: { '@type': 'Organization', name: site.name },
    ...(props.image ? { image: `https://${site.domain}${props.image}` } : {}),
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `https://${site.domain}/` },
      { '@type': 'ListItem', position: 2, name: props.kind, item: `https://${site.domain}/${segment}` },
      { '@type': 'ListItem', position: 3, name: props.title, item: canonical },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: props.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {props.faq.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <header className={`article-hero ${segment}-article-hero`}>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${segment}`}>{props.kind}</Link>
          <span aria-hidden="true">/</span>
          <span>{props.category}</span>
        </nav>
        <div className="article-hero-grid">
          <div>
            <p className="eyebrow">{props.category}</p>
            <h1>{props.title}</h1>
            <p className="article-deck">{props.description}</p>
            <p className="meta">
              By {site.name} Editorial Team ·{' '}
              <time dateTime={props.publishedAt}>
                {`Published ${new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${props.publishedAt}T00:00:00Z`))}`}
              </time>
            </p>
          </div>
          {props.image ? (
            <figure className="topic-image">
              <img src={props.image} alt={`${props.title} topic illustration`} />
            </figure>
          ) : (
            <div className="topic-visual" role="img" aria-label={`Topic illustration for ${props.title}`}>
              <span />
              <strong>{props.title}</strong>
            </div>
          )}
        </div>
      </header>
      <section className="article-shell">
        <article className="article-prose">
          <div className="takeaway">
            <p className="eyebrow">Key takeaway</p>
            <p>{props.keyTakeaway}</p>
          </div>
          <ArticleToc items={toc} mobile />
          <ArticleBanner {...topBanner} />
          {props.sections.map((section, index) => (
            <Fragment key={section.heading}>
              <section>
                <h2 id={headingId(section.heading)}>{section.heading}</h2>
                {section.paragraphs.map((p) => <p key={p}>{renderInline(p)}</p>)}
                {section.table && (
                  <div className="table-scroll">
                    <table>
                      {section.table.caption && <caption>{section.table.caption}</caption>}
                      <thead>
                        <tr>{section.table.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join('|')}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderInline(cell)}</td>)}</tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
              {index === middleIndex && (
                <ArticleBanner {...middleBanner} />
              )}
            </Fragment>
          ))}
          {props.methodology?.length ? (
            <section>
              <h2 id="methodology">Methodology</h2>
              {props.methodology.map((p) => <p key={p}>{renderInline(p)}</p>)}
            </section>
          ) : null}
          <section className="article-faq">
            <h2 id="common-questions">Common questions</h2>
            {props.faq.length ? props.faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{renderInline(item.a)}</p>
              </details>
            )) : (
              <>
                <h3>How should teams use this brief?</h3>
                <p>Use it to ask better operating questions, then validate the final procedure with the people who own the system, policy, and customer relationship.</p>
                <h3>Does this define a universal benchmark?</h3>
                <p>No. The right thresholds and controls depend on your product, customers, agreements, systems, and accountable owners.</p>
              </>
            )}
          </section>
          <section id="sources" className="source-panel">
            <h2>Sources and context</h2>
            <p>Sources provide public context. Their inclusion does not imply endorsement of this site or a guaranteed business result.</p>
            <ul>
              {props.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} rel="noopener noreferrer">{source.label}</a>
                  {source.publisher && <span> · {source.publisher}</span>}
                </li>
              ))}
            </ul>
          </section>
          <ArticleBanner {...bottomBanner} />
        </article>
        <aside className="article-rail" aria-label="Article resources">
          <ArticleToc items={toc} />
          <div className="rail-card">
            <p className="eyebrow">Related service</p>
            <Link href={props.relatedService || '/services'}>Explore the related support scope</Link>
          </div>
          {props.relatedArticles.length > 0 && (
            <div className="rail-card">
              <p className="eyebrow">Continue reading</p>
              {props.relatedArticles.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            </div>
          )}
          <div className="rail-card rail-cta">
            <p>Need a controlled first workflow?</p>
            <Link className="button secondary owner-sidebar-cta" href="/contact-us">Talk with our team</Link>
          </div>
        </aside>
      </section>
    </main>
  );
}
