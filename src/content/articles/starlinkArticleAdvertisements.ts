import type { ComponentProps } from "react";
import type { ArticleAdvertisement } from "@/components/articles/ArticleAdvertisement";

// Manually selected text sections. Each ad follows the opening paragraph and
// precedes more editorial copy, keeping installation photos away from the ad.
type Placement = Omit<ComponentProps<typeof ArticleAdvertisement>, "campaign">;
const roofImage = {
  src: "/images/work-photos/Starlink/jarrahdale-installation.webp",
  alt: "Starlink dish professionally roof-mounted at a rural Jarrahdale property",
};
const homeImage = {
  src: "/images/work-photos/Starlink/clarkson-family-home-starlink.webp",
  alt: "Starlink roof installation with neatly protected cabling at a Clarkson home",
};

export const starlinkArticleAdvertisements: Record<string, Record<string, Placement>> = {
  "is-starlink-worth-it": {
    "Is Starlink Worth It?": {
      placement: "within-starlink-value",
      creativeId: "value-professional-installation",
      imagePosition: "left",
      overrides: { headline: "Considering Starlink? Plan the installation too.", image: roofImage },
    },
    "Case Study: Starlink Saves the Semester in Camillo": {
      placement: "within-camillo-case-study",
      creativeId: "value-get-connected",
      imagePosition: "right",
      overrides: { headline: "Ready to get your home connected?", image: homeImage },
    },
  },
  "starlink-installation-cost-perth": {
    "Beware of Rock-Bottom Base Prices": {
      placement: "within-base-price-advice",
      creativeId: "cost-property-quote",
      imagePosition: "left",
      overrides: { headline: "Get an installation quote for your property.", image: roofImage },
    },
    "DIY vs Professional Installation": {
      placement: "within-diy-comparison",
      creativeId: "cost-professional-finish",
      imagePosition: "right",
      overrides: { headline: "Invest in a proper permanent setup.", image: homeImage },
    },
  },
  "starlink-vs-nbn-perth": {
    "Speed Comparison": {
      placement: "within-speed-comparison",
      creativeId: "comparison-starlink-installation",
      imagePosition: "left",
      overrides: { headline: "Choosing Starlink? Get the setup right.", image: roofImage },
    },
    "Installation Comparison": {
      placement: "within-installation-comparison",
      creativeId: "comparison-permanent-setup",
      imagePosition: "right",
      overrides: { headline: "Turn your Starlink kit into a permanent setup.", image: homeImage },
    },
  },
  "what-makes-a-great-starlink-installer": {
    "A Strong Mount Is More Important Than Most People Realise": {
      placement: "within-mounting-advice",
      creativeId: "installer-secure-mount",
      imagePosition: "left",
      overrides: { headline: "Secure mounting. A tidy installation.", image: roofImage },
    },
    "A Good Installer Supports You After Installation": {
      placement: "within-installer-support",
      creativeId: "installer-local-help",
      imagePosition: "right",
      overrides: { headline: "Book a local Perth Starlink installer.", image: homeImage },
    },
  },
  "starlink-setup-wa": {
    "mount-dish": {
      placement: "within-dish-mounting",
      creativeId: "setup-roof-mount",
      imagePosition: "left",
      overrides: { headline: "Need a hand with the roof mounting?", image: roofImage },
    },
    "drill-wall": {
      placement: "within-cable-entry",
      creativeId: "setup-weatherproof-entry",
      imagePosition: "right",
      overrides: { headline: "Finish your Starlink installation properly.", image: homeImage },
    },
  },
};
