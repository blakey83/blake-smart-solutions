import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ArticlePageTemplate } from "@/components/articles/ArticlePageTemplate";
import { ArticleSection } from "@/components/articles/ArticleContent";
import { ArticleAdvertisement } from "@/components/articles/ArticleAdvertisement";
import { meshWifiComparisonContent as article, type WifiComparisonBlock, type WifiComparisonSection } from "@/content/articles/wifi/meshWifiComparison";
import { recentWifiInstallationsContent } from "@/content/recent-installations/wifi";
import { absoluteUrl, AUTHOR_NAME, buildArticleNode, buildFaqPageNode, buildSchemaGraph } from "@/lib/jsonLd";
import { buildSeoMetadata } from "@/lib/seoMetadata";

const heroImage = {
  src: "/images/solutions/wifi/sorrento-ceiling-wifi-access-point.webp",
  alt: "Ceiling-mounted Wi-Fi access point installed by Blake Smart Solutions",
};
const portBouvardImage = {
  src: "/images/articles/mesh-wifi-comparison/port-bouvard-starlink.jpg",
  alt: "Roof-mounted Starlink dish overlooking the waterfront at the Port Bouvard installation",
  caption: "Starlink installation at a three-storey waterfront property in Port Bouvard. Three Deco X55 units were also supplied and installed as part of the job.",
};
const seo = buildSeoMetadata({
  title: article.pageTitle,
  description: article.pageDescription,
  path: article.pagePath,
  type: "article",
  image: { url: heroImage.src, alt: heroImage.alt },
});
export const metadata: Metadata = {
  ...seo,
  openGraph: { ...seo.openGraph, type: "article", publishedTime: article.publishedTime, modifiedTime: article.modifiedTime, authors: [AUTHOR_NAME] },
};
const faqs = article.faqs.map(faq => ({ question: faq.question, answer: faq.paragraphs.join("\n\n") }));
const structuredData = buildSchemaGraph([
  {
    ...buildArticleNode({
      headline: article.title,
      description: article.pageDescription,
      pageUrl: absoluteUrl(article.pagePath),
      images: [heroImage, portBouvardImage, ...article.sections.flatMap(section => section.blocks.filter(block => block.kind === "photo"))],
      datePublished: article.publishedTime,
      dateModified: article.modifiedTime,
    }),
    "@id": `${absoluteUrl(article.pagePath)}#article`,
    url: absoluteUrl(article.pagePath),
    inLanguage: "en-AU",
    articleSection: "Wi-Fi and networking",
    about: [
      { "@type": "Thing", name: "Mesh Wi-Fi" },
      { "@type": "Thing", name: "Wi-Fi extenders" },
      { "@type": "Thing", name: "Hardwired wireless access points" },
      { "@type": "Thing", name: "Ethernet backhaul" },
    ],
  },
  buildFaqPageNode(article.pagePath, faqs),
  {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(article.pagePath)}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Wi-Fi Solutions Perth", item: absoluteUrl("/wifi-solutions-perth") },
      { "@type": "ListItem", position: 3, name: article.title, item: absoluteUrl(article.pagePath) },
    ],
  },
]);

// Only the approved draft's inline syntax is needed here: links and bold text.
function InlineText({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <Link key={index} href={link[2]} className="underline decoration-[var(--color-accent-text)] underline-offset-4">{link[1]}</Link>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function Blocks({ blocks }: { blocks: WifiComparisonBlock[] }) {
  return blocks.map((block, index) => {
    switch (block.kind) {
      case "paragraph": return <p key={index} className="text-base leading-8 text-[var(--color-muted)] sm:text-lg"><InlineText text={block.text} /></p>;
      case "heading": return <h3 key={index} className="pt-5 text-xl font-semibold tracking-tight sm:text-2xl">{block.text}</h3>;
      case "list": return <ul key={index} className="list-disc space-y-2 pl-6 text-base leading-8 marker:text-[var(--color-accent-text)] sm:text-lg">{block.items.map(item => <li key={item}><InlineText text={item} /></li>)}</ul>;
      case "diagram": return (
        <figure key={index} className="my-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
          <a href={block.src} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge diagram: ${block.caption} (opens in a new tab)`} className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]">
            <Image src={block.src} alt={block.alt} width={960} height={520} unoptimized className="h-auto w-full" />
          </a>
          <figcaption className="px-5 py-4 text-sm leading-6 text-[var(--color-muted)]">{block.caption} <a href={block.src} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--color-accent-text)] underline">Enlarge diagram<span className="sr-only"> (opens in a new tab)</span></a></figcaption>
        </figure>
      );
      case "photo": return (
        <figure key={index} className="my-8 overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
          <a href={block.src} target="_blank" rel="noopener noreferrer" aria-label={`View full image: ${block.alt} (opens in a new tab)`} className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-text)]">
            <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(min-width: 768px) 45rem, 100vw" className="mx-auto h-auto max-h-[36rem] w-auto max-w-full object-contain" />
          </a>
          <figcaption className="px-5 py-4 text-sm leading-6 text-[var(--color-muted)]">{block.caption} <a href={block.src} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--color-accent-text)] underline">View full image<span className="sr-only"> (opens in a new tab)</span></a></figcaption>
        </figure>
      );
      case "table": return null; // Rendered by the shared article comparison component.
    }
  });
}

function sectionProps(section: WifiComparisonSection) {
  const comparison = section.blocks.find(block => block.kind === "table");
  return {
    id: section.id,
    title: section.title,
    image: section.id === "real-installation-example-mesh-wi-fi-in-a-three-storey-port-bouvard-home" ? portBouvardImage : undefined,
    comparison: comparison?.kind === "table" ? { caption: "Wi-Fi solution comparison", columns: comparison.columns, rows: comparison.rows } : undefined,
    content: <Blocks blocks={section.blocks.filter(block => block.kind !== "table")} />,
  };
}

export default function MeshWifiComparisonPage() {
  return <ArticlePageTemplate
    title={article.title}
    hero={{ eyebrow: "Perth home Wi-Fi guide", intro: article.intro.join("\n\n"), image: heroImage }}
    author={AUTHOR_NAME}
    publishedTime={article.publishedTime}
    modifiedTime={article.modifiedTime}
    quickAnswer={<div className="space-y-5"><Blocks blocks={article.quickAnswer} /></div>}
    showTableOfContents
    structuredData={structuredData}
    sections={article.sections.map(sectionProps)}
    afterSection={{
      "why-full-wi-fi-bars-don-t-always-mean-fast-internet": <ArticleAdvertisement campaign="wifiInstallation" placement="after-full-wifi-bars" creativeId="wifi-comparison-indoor-ap" layout="visual" imagePosition="left" />,
      "which-wi-fi-solution-should-you-choose": <ArticleAdvertisement campaign="wifiAssessment" placement="after-choose-wifi-solution" creativeId="wifi-comparison-professional-survey" layout="visual" imagePosition="right" />,
    }}
    faqs={faqs}
    afterSections={<ArticleSection section={sectionProps(article.conclusion)} />}
    relatedTitle="Keep improving your home Wi-Fi"
    relatedArticles={[
      { title: "7 Ways to Fix Wi-Fi Problems at Home", description: "Find where your home connection breaks down before buying more equipment.", href: "/articles/7-ways-to-fix-wifi" },
      { title: "Why Fast NBN (or Starlink) Still Feels Slow", description: "Understand the difference between your internet connection and the Wi-Fi inside your home.", href: "/articles/why-nbn-feels-slow" },
    ]}
    recentInstallations={{
      eyebrow: "Our work",
      title: "Recent Wi-Fi installations",
      installations: [1, 4, 6].map(index => {
        const job = recentWifiInstallationsContent.completedJobs[index];
        return { job, title: job.title, href: "/recent-installations/wifi" };
      }),
    }}
    finalCta={{
      eyebrow: "Blake Smart Solutions",
      title: "Get help with your home Wi-Fi",
      description: "Tell us where your Wi-Fi doesn't reach, and we'll help you find the right solution for your property.",
      button: { label: "Ask about your Wi-Fi", action: "enquiry", enquiryProductName: "Wi-Fi Solutions", enquiryDefaultMessage: "Hi, I'd like help comparing mesh Wi-Fi and hardwired access points for my home." },
      secondaryButton: { label: "Explore Wi-Fi solutions", action: "link", href: "/wifi-solutions-perth" },
    }}
  />;
}
