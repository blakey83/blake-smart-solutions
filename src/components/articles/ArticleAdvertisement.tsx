import Image from "next/image";
import Link from "next/link";
import {
  articleAdvertisements,
  type ArticleAdvertisementConfig,
  type ArticleAdvertisementId,
} from "@/content/articles/advertisements";
import { AdvertisementTracking } from "./AdvertisementTracking";

type ArticleAdvertisementProps = {
  campaign: ArticleAdvertisementId;
  /** Unique placement within the article, also included in analytics. */
  placement: string;
  /** Stable creative name; change this when testing a different advertisement. */
  creativeId?: string;
  layout?: "compact" | "visual";
  imagePosition?: "left" | "right";
  overrides?: Partial<Pick<ArticleAdvertisementConfig,
    "headline" | "description" | "image" | "pricing" | "buttonText" | "href"
  >>;
};

export function ArticleAdvertisement({
  campaign,
  placement,
  creativeId = "default",
  layout = "visual",
  imagePosition = "left",
  overrides,
}: ArticleAdvertisementProps) {
  const defaults: ArticleAdvertisementConfig = articleAdvertisements[campaign];
  const ad = { ...defaults, ...overrides, image: overrides?.image ?? defaults.image };
  const visual = layout === "visual";
  const imageOnRight = imagePosition === "right";

  return (
    <AdvertisementTracking
      key={`${campaign}:${placement}:${creativeId}`}
      campaign={campaign}
      placement={placement}
      creativeId={creativeId}
    >
      <aside
        aria-label="Blake Smart Solutions service advertisement"
        className="my-10 overflow-hidden rounded-3xl border border-sky-900 bg-[#101f30] text-white shadow-lg"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] sm:px-6">
          <span>Blake Smart Solutions</span>
          <span className="text-sky-200">Service advertisement</span>
        </div>
        <div className={visual ? `grid ${imageOnRight ? "sm:grid-cols-[3fr_2fr]" : "sm:grid-cols-[2fr_3fr]"}` : ""}>
          {visual && (
            <div className={`relative aspect-[2/1] sm:aspect-auto ${imageOnRight ? "sm:col-start-2 sm:row-start-1" : ""}`}>
              <Image
                src={ad.image.src}
                alt={ad.image.alt}
                fill
                sizes="(min-width: 768px) 18rem, (min-width: 640px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className={`min-w-0 p-5 sm:p-6 ${visual ? (imageOnRight ? "sm:col-start-1 sm:row-start-1" : "") : "sm:flex sm:items-center sm:gap-6"}`}>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">{ad.serviceLabel}</p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">{ad.headline}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-200">{ad.description}</p>
              {ad.pricing && <p className="mt-3 text-xl font-semibold">{ad.pricing}</p>}
            </div>
            <Link
              href={ad.href}
              className="mt-5 inline-flex min-h-12 max-w-full shrink-0 items-center justify-center rounded-full bg-white px-5 py-3 text-center text-sm font-semibold !text-[#101f30] transition hover:bg-sky-100"
            >
              {ad.buttonText} →
            </Link>
          </div>
        </div>
      </aside>
    </AdvertisementTracking>
  );
}
