import { starlinkArticleAdvertisements } from "@/content/articles/starlinkArticleAdvertisements";
import { ArticleAdvertisement } from "./ArticleAdvertisement";

/** Render only explicitly configured placements; never insert ads automatically. */
export function StarlinkArticleAdvertisement({ article, section }: { article: string; section?: string }) {
  const placement = section ? starlinkArticleAdvertisements[article]?.[section] : undefined;
  return placement ? <ArticleAdvertisement campaign="starlinkInstallation" {...placement} /> : null;
}
