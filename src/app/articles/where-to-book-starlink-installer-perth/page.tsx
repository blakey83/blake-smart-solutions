import { StarlinkReferralCta } from "../is-starlink-worth-it/StarlinkReferralCta";
import type { Metadata } from "next";
import { bookStarlinkInstallerPerthContent } from "@/content/articles/bookStarlinkInstallerPerth";
import { siteMetadataContent } from "@/content/components/siteContent";
import { absoluteUrl, AUTHOR_NAME, buildArticleNode, buildFaqPageNode, buildSchemaGraph } from "@/lib/jsonLd";
import { ArticlePageTemplate } from "@/components/articles/ArticlePageTemplate";
import { ArticleAdvertisement } from "@/components/articles/ArticleAdvertisement";
import { recentStarlinkInstallationsContent } from "@/content/recent-installations/starlink";

const pagePath = bookStarlinkInstallerPerthContent.pagePath;
const pageUrl = `${siteMetadataContent.website}${pagePath}`;
const heroImageUrl = `${siteMetadataContent.website}${bookStarlinkInstallerPerthContent.hero.image.src}`;

export const metadata: Metadata = {
  title: bookStarlinkInstallerPerthContent.pageTitle,
  description: bookStarlinkInstallerPerthContent.pageDescription,
  keywords: bookStarlinkInstallerPerthContent.keywords,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: bookStarlinkInstallerPerthContent.pageTitle,
    description: bookStarlinkInstallerPerthContent.pageDescription,
    url: pageUrl,
    siteName: siteMetadataContent.businessName,
    images: [
      {
        url: heroImageUrl,
        alt: bookStarlinkInstallerPerthContent.hero.image.alt,
      },
    ],
    locale: "en_AU",
    type: "article",
    publishedTime: bookStarlinkInstallerPerthContent.publishedTime,
    modifiedTime: bookStarlinkInstallerPerthContent.modifiedTime,
  },
  twitter: {
    card: "summary_large_image",
    title: bookStarlinkInstallerPerthContent.pageTitle,
    description: bookStarlinkInstallerPerthContent.pageDescription,
    images: [heroImageUrl],
  },
};

const structuredData = buildSchemaGraph([
  buildArticleNode({
    headline: bookStarlinkInstallerPerthContent.pageTitle,
    description: bookStarlinkInstallerPerthContent.pageDescription,
    pageUrl,
    images: [
      bookStarlinkInstallerPerthContent.hero.image,
      ...bookStarlinkInstallerPerthContent.images,
    ],
    datePublished: bookStarlinkInstallerPerthContent.publishedTime,
    dateModified: bookStarlinkInstallerPerthContent.modifiedTime,
  }),
  {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteMetadataContent.website,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Starlink Installation Perth",
        item: absoluteUrl("/starlink-installation-perth"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: bookStarlinkInstallerPerthContent.pageTitle,
        item: pageUrl,
      },
    ],
  },
  buildFaqPageNode(pagePath, bookStarlinkInstallerPerthContent.faqs),
]);

// Stable section anchors also define manual, contextual advertising placements.
const sectionIds = [
  "buying-and-booking", "what-installers-do", "dish-location", "cable-routing",
  "router-location", "router-brackets", "diy-installation", "professional-installation",
  "whats-included", "requesting-a-quote", "service-areas", "frequently-asked-questions", "book-an-installer",
];

export default function WhereToBookAStarlinkInstallerPerthPage() {
  const content = bookStarlinkInstallerPerthContent;
  return <ArticlePageTemplate
    title={content.pageTitle}
    hero={content.hero}
    author={AUTHOR_NAME}
    publishedTime={content.publishedTime}
    modifiedTime={content.modifiedTime}
    quickAnswer={content.summary}
    showTableOfContents
    structuredData={structuredData}
    contextualLinks={[
      { phrase: "Starlink installation quote", href: "/articles/starlink-installation-cost-perth" },
      { phrase: "point-to-point link", href: "/wifi-solutions-perth/internet-to-sheds-workshops" },
    ]}
    sections={content.sections.map((section, index) => ({
      ...section,
      id: sectionIds[index],
      image: index % 2 === 1 ? content.images[Math.floor(index / 2)] : undefined,
    }))}
    beforeSections={<StarlinkReferralCta position="top" />}
    afterSections={<StarlinkReferralCta position="bottom" />}
    // Place ads after text-only sections, with editorial copy before the next photo.
    afterSection={{
      "dish-location": (
        <ArticleAdvertisement
          campaign="starlinkInstallation"
          placement="after-dish-location"
          creativeId="roof-mount-jarrahdale"
          layout="visual"
          imagePosition="left"
          overrides={{
            headline: "Get your Starlink mounted properly.",
            image: {
              src: "/images/work-photos/Starlink/jarrahdale-installation.webp",
              alt: "Starlink dish installed on a Colorbond roof at a rural Jarrahdale property",
            },
          }}
        />
      ),
      "whats-included": (
        <ArticleAdvertisement
          campaign="starlinkInstallation"
          placement="after-whats-included"
          creativeId="permanent-install-clarkson"
          layout="visual"
          imagePosition="right"
          overrides={{
            headline: "Ready for a permanent Starlink setup?",
            image: {
              src: "/images/work-photos/Starlink/clarkson-family-home-starlink.webp",
              alt: "Professionally mounted Starlink dish with protected cabling on a Clarkson home",
            },
          }}
        />
      ),
    }}
    relatedArticles={content.relatedArticles}
    relatedTitle="Keep researching Starlink"
    recentInstallations={{
      eyebrow: "Our work",
      title: "Recent Starlink installations",
      installations: recentStarlinkInstallationsContent.completedJobs.slice(0, 3).map(job => ({
        job,
        title: job.title,
        href: "/recent-installations/starlink",
      })),
    }}
    finalCta={{
      ...content.finalCta,
      button: { label: content.finalCta.buttonLabel, action: "enquiry", enquiryProductName: "Starlink Installation", enquiryDefaultMessage: "Hi, I'm interested in getting help with my Starlink setup." },
      secondaryButton: { label: "View Starlink installation Perth", action: "link", href: "/starlink-installation-perth" },
    }}
  />;
}
