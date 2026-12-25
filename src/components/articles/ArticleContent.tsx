import Image from "next/image";
import { ContextualArticleText } from "@/components/ContextualArticleText";
import type { ArticleImageData, ArticleSectionData } from "./types";

export function ArticleImage({ image }: { image: ArticleImageData }) {
  return <figure className="my-10 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white">
    <div className="relative aspect-[16/10]"><Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 48rem, 100vw" className="object-cover" /></div>
    {image.caption && <figcaption className="px-5 py-3 text-sm text-[var(--color-muted)]">{image.caption}</figcaption>}
  </figure>;
}

export function ArticleSection({ section, links = [] }: { section: ArticleSectionData; links?: { phrase: string; href: string }[] }) {
  const paragraphs = (items?: string[]) => items?.map((text) => <p key={text} className="text-base leading-8 text-[var(--color-muted)] sm:text-lg"><ContextualArticleText text={text} links={links} /></p>);
  return <section id={section.id} className="border-t border-[var(--color-border)] pt-9">
    <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{section.title}</h2>
    <div className="mt-5 space-y-5">
      {paragraphs(section.paragraphs)}
      {section.bullets && <ul className="list-disc space-y-2 pl-6 text-base leading-8 marker:text-[var(--color-accent-text)] sm:text-lg">{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
      {section.subsections?.map(sub => <div key={sub.title} className="space-y-3"><h3 className="pt-4 text-xl font-semibold sm:text-2xl">{sub.title}</h3>{paragraphs(sub.paragraphs)}</div>)}
      {section.callout && <aside className="rounded-2xl border-l-4 border-[var(--color-accent)] bg-[var(--color-accent-soft)] p-6"><h3 className="font-semibold">{section.callout.title}</h3><p className="mt-2 leading-7">{section.callout.text}</p></aside>}
      {section.comparison && <div role="region" aria-label={section.comparison.caption} tabIndex={0} className="overflow-x-auto rounded-xl border border-[var(--color-border)]"><table className="w-full border-collapse text-left text-sm leading-6"><caption className="p-4 text-left font-semibold">{section.comparison.caption}</caption><thead className="bg-[var(--color-section)]"><tr>{section.comparison.columns.map(col => <th key={col} scope="col" className="p-4">{col}</th>)}</tr></thead><tbody>{section.comparison.rows.map((row, i) => <tr key={i} className="border-t border-[var(--color-border)]">{row.map((cell, j) => j === 0 ? <th key={j} scope="row" className="p-4 font-medium">{cell}</th> : <td key={j} className="p-4">{cell}</td>)}</tr>)}</tbody></table></div>}
      {section.content}
    </div>
    {section.image && <ArticleImage image={section.image} />}
  </section>;
}
