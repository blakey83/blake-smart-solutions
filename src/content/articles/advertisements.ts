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
  wifiInstallation: {
    serviceLabel: "Professional Wi-Fi installation",
    headline: "Stop buying Wi-Fi equipment that doesn't fix the problem.",
    description: "Mesh systems, hardwired access points and reliable whole-home Wi-Fi. Designed around your Perth property.",
    buttonText: "Explore Wi-Fi solutions",
    href: "/wifi-solutions-perth",
    image: {
      src: "/images/work-photos/WiFi/hocking-ceiling-wifi-access-points.webp",
      alt: "Hardwired ceiling-mounted Wi-Fi access point installed in a Hocking home",
    },
  },
  wifiAssessment: {
    serviceLabel: "Perth Wi-Fi assessments",
    headline: "Not sure what your home actually needs?",
    description: "We'll assess your existing network, identify coverage problems and recommend the right solution for your property.",
    buttonText: "Find your Wi-Fi solution",
    href: "/wifi-solutions-perth",
    image: {
      src: "/images/solutions/wifi/wifi-survey-beaconsfield.png",
      alt: "Blake Smart Solutions technician surveying Wi-Fi with a laptop and wireless adapter",
    },
  },
} satisfies Record<string, ArticleAdvertisementConfig>;
export type ArticleAdvertisementId = keyof typeof articleAdvertisements;
