# Educational articles

`src/components/articles/ArticlePageTemplate.tsx` is the shared server-rendered layout. Only the Where to Book a Starlink Installer in Perth article currently uses it; other articles await review.

Use `src/app/articles/where-to-book-starlink-installer-perth/page.tsx` as the integration example. Keep editorial copy in `src/content/articles/` and supply stable, unique section IDs. The template supports an optional hero image, quick answer, table of contents, contextual links, section images with captions, subsections, bullets, comparison tables, callouts, custom React content, FAQs, related articles, recent installations and an enquiry or link CTA. Dates are displayed from the same source as Article schema. Keep original publication dates; change modification dates when editorial content changes.

Each section can provide `comparison: { caption, columns, rows }` or `callout: { title, text }`. Comparison row lengths should match the number of columns. Use `faqs` for a separate FAQ block, or subsections to preserve an existing FAQ presentation. Supply the matching FAQs to `buildFaqPageNode` and build Article and breadcrumb nodes using the existing `src/lib/jsonLd.ts` helpers. The initial route preserves its existing metadata export and schema graph.

## Internal advertisements

Edit `src/content/articles/advertisements.ts` to change shared campaign headlines, service labels, descriptions, destination URLs, button text, optional pricing and installation photographs. Pricing is intentionally omitted until an approved offer is supplied. Add campaigns there to promote other services.

The other five Starlink articles use `StarlinkArticleAdvertisement`, with two manually selected placements per article configured in `src/content/articles/starlinkArticleAdvertisements.ts`. Ads follow the opening paragraph of the selected section, before further editorial copy or subsections. These pages retain their existing layouts and URLs; they have not been migrated to the shared article template. Campaign descriptions, button text and destinations remain inherited from the central campaign.

Insert `<ArticleAdvertisement campaign="starlinkInstallation" placement="unique-placement" creativeId="roof-mount-v1" />` (visual by default), or use `layout="compact"` through the template's `afterSection` map, keyed by a stable section ID. Placement is manually chosen per article; there is no automatic insertion. `beforeSections`, `afterSections` and section `content` slots allow other editorial components, including existing referral blocks.

Visual advertisements always include an image, inherited from the required campaign image or supplied through `overrides.image`. Use `imagePosition="left"` (default) or `imagePosition="right"`; desktop photography uses 40% of the width and copy uses 60%. On mobile the photograph stays above the copy in a compact 2:1 frame.

Use `overrides={{ headline, description, image, pricing, buttonText, href }}` to customise any of these fields for an individual placement. Omitted values inherit campaign defaults. An empty pricing string hides campaign pricing. Give each creative a stable `creativeId` so it can be compared independently in analytics; update that ID when replacing a creative. Choose genuine installation images that differ from the surrounding editorial photographs. Place advertisements after text-only sections and ensure the following section contains editorial copy before its next photograph, so ads never sit directly above or below editorial images.

Advertisements are marked as service advertisements and use genuine installation photography. Images have reserved aspect ratios; no carousel or animation scripts are used. Presentation stays server-rendered with one small client boundary for tracking.

The existing Google event queue receives `article_ad_impression` once per mounted advertisement after at least 50% is visible for one continuous second, and `article_ad_click` for destination link clicks. Both include `campaign_id`, `ad_placement`, `creative_id` and `article_path`. These are engagement measurements, not enquiry conversions. Existing enquiry tracking remains responsible for lead events. Events are safely skipped if the existing Google tracking function is unavailable.

## Review

Review `/articles/where-to-book-starlink-installer-perth` on mobile and desktop before migrating any other articles. Existing article text, contextual links, referral blocks, images, canonical URL, social metadata and Article/FAQ/breadcrumb schema are retained. Recent installation cards reuse `RecentInstallationsSection`; end-of-article buttons reuse `SolutionCta`.
