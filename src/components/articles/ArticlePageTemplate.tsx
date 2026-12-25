import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { RecentInstallationsSection } from "@/components/home/RecentInstallationsSection";
import { SolutionCta } from "@/components/solutions/SolutionCta";
import { ArticleSection } from "./ArticleContent";
import type { ArticleTemplateProps } from "./types";

const dateLabel = (date: string) => new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
const eyebrow = "text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]";

export function ArticlePageTemplate(props: ArticleTemplateProps) {
  return <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(props.structuredData).replace(/</g, "\\u003c") }} />
    <header className="border-b border-[var(--color-border)] bg-white">
      <div className={`mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 lg:px-8 lg:py-20 ${props.hero.image ? "lg:grid-cols-[1fr_0.9fr] lg:items-center" : ""}`}>
        <div><p className={eyebrow}>{props.hero.eyebrow}</p><h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{props.title}</h1><p className="mt-6 whitespace-pre-line text-lg leading-8 text-[var(--color-muted)]">{props.hero.intro}</p>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-6 text-[var(--color-muted)]"><span>By {props.author}</span><span>Published <time dateTime={props.publishedTime}>{dateLabel(props.publishedTime)}</time></span><span>Updated <time dateTime={props.modifiedTime}>{dateLabel(props.modifiedTime)}</time></span></div>
        </div>
        {props.hero.image && <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[var(--color-border)]"><Image src={props.hero.image.src} alt={props.hero.image.alt} fill sizes="(min-width: 1024px) 32rem, 100vw" loading="eager" className="object-cover" /></div>}
      </div>
    </header>
    <main>
      <article aria-label={props.title} className="mx-auto max-w-3xl space-y-9 px-5 py-12 sm:px-6 lg:py-16">
        {props.quickAnswer && <aside aria-label="Quick answer" className="rounded-2xl border-l-4 border-[var(--color-accent)] bg-white p-6"><h2 className={eyebrow}>Quick answer</h2><div className="mt-3 text-lg leading-8">{props.quickAnswer}</div></aside>}
        {props.showTableOfContents && <nav aria-label="Table of contents" className="rounded-2xl border border-[var(--color-border)] bg-white p-6"><h2 className="text-lg font-semibold">In this article</h2><ol className="mt-4 grid list-decimal gap-x-8 gap-y-3 pl-5 text-sm leading-6 sm:grid-cols-2">{props.sections.map(s => <li key={s.id}><a href={`#${s.id}`} className="underline decoration-[var(--color-border-strong)] underline-offset-4 hover:text-[var(--color-accent-text)]">{s.title}</a></li>)}{props.faqs?.length ? <li><a href="#article-faqs" className="underline">Frequently asked questions</a></li> : null}</ol></nav>}
        {props.beforeSections}
        {props.sections.map(section => <Fragment key={section.id}><ArticleSection section={section} links={props.contextualLinks} />{props.afterSection?.[section.id]}</Fragment>)}
        {props.faqs?.length ? <section id="article-faqs"><h2 className="text-3xl font-semibold">Frequently asked questions</h2><div className="mt-6 divide-y divide-[var(--color-border)]">{props.faqs.map(faq => <details key={faq.question} className="py-5"><summary className="cursor-pointer text-lg font-semibold">{faq.question}</summary><p className="mt-4 whitespace-pre-line leading-8 text-[var(--color-muted)]">{faq.answer}</p></details>)}</div></section> : null}
        {props.afterSections}
      </article>
      {!!props.relatedArticles?.length && <section aria-labelledby="related-articles" className="border-y border-[var(--color-border)] bg-white px-5 py-14"><div className="mx-auto max-w-6xl"><p className={eyebrow}>Related articles</p><h2 id="related-articles" className="mt-3 text-3xl font-semibold">{props.relatedTitle ?? "Keep exploring"}</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{props.relatedArticles.map(article => <Link key={article.href} href={article.href} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-page)] p-6 hover:border-[var(--color-accent)]"><h3 className="text-xl font-semibold">{article.title}</h3><p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{article.description}</p><span className="mt-5 inline-flex text-sm font-semibold text-[var(--color-accent-text)]">Read article →</span></Link>)}</div></div></section>}
      {props.recentInstallations && <RecentInstallationsSection id="article-installations" content={props.recentInstallations} />}
      <section className="bg-white px-5 py-16 text-center"><div className="mx-auto max-w-3xl"><p className={eyebrow}>{props.finalCta.eyebrow}</p><h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{props.finalCta.title}</h2><p className="mt-4 leading-8 text-[var(--color-muted)]">{props.finalCta.description}</p><div className="mx-auto mt-8 flex max-w-sm flex-col gap-3"><SolutionCta button={props.finalCta.button} />{props.finalCta.secondaryButton && <SolutionCta button={props.finalCta.secondaryButton} variant="secondary" />}</div></div></section>
    </main>
  </div>;
}
