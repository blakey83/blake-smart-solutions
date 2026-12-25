import type { ComponentProps, ReactNode } from "react";
import type { RecentInstallationsSection } from "@/components/home/RecentInstallationsSection";
import type { CtaButton } from "@/components/solutions/types";

export type ArticleImageData = { src: string; alt: string; caption?: string };
export type ArticleSectionData = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: { title: string; paragraphs: string[] }[];
  image?: ArticleImageData;
  callout?: { title: string; text: string };
  comparison?: { caption: string; columns: string[]; rows: string[][] };
  content?: ReactNode;
};
export type ArticleTemplateProps = {
  title: string;
  hero: { eyebrow: string; intro: string; image?: ArticleImageData };
  author: string;
  publishedTime: string;
  modifiedTime: string;
  quickAnswer?: ReactNode;
  showTableOfContents?: boolean;
  sections: ArticleSectionData[];
  contextualLinks?: { phrase: string; href: string }[];
  beforeSections?: ReactNode;
  afterSections?: ReactNode;
  /** Explicit section IDs keep advertising placement independent of section order. */
  afterSection?: Record<string, ReactNode>;
  faqs?: { question: string; answer: string }[];
  relatedArticles?: { title: string; description: string; href: string }[];
  relatedTitle?: string;
  recentInstallations?: NonNullable<ComponentProps<typeof RecentInstallationsSection>>["content"];
  finalCta: { eyebrow: string; title: string; description: string; button: CtaButton; secondaryButton?: CtaButton };
  structuredData: object;
};
