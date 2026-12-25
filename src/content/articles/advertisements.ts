import type { ArticleImageData } from "@/components/articles/types";

export type ArticleAdvertisementConfig = {
  serviceLabel: string;
  headline: string;
  description: string;
  buttonText: string;
  href: string;
  pricing?: string;
  image: ArticleImageData;
};

// Shared campaigns: change copy, destinations and any approved pricing here.
// Pricing is optional; property-specific installation quotes are used for now.
export const articleAdvertisements = {
  starlinkInstallation: {
    serviceLabel: "Starlink installation • Perth",
    headline: "Your Starlink kit. Professionally installed.",
    description: "Roof mounting, tidy cable routing and weatherproof entry across Perth. Send us your property details for an installation quote.",
    buttonText: "Explore Starlink installation",
    href: "/starlink-installation-perth",
    image: {
      src: "/images/work-photos/Starlink/baldivis-starlink-work-from-home-card.jpg",
      alt: "Blake Smart Solutions Starlink roof installation with protected cabling in Baldivis",
    },
  },
} satisfies Record<string, ArticleAdvertisementConfig>;
export type ArticleAdvertisementId = keyof typeof articleAdvertisements;
