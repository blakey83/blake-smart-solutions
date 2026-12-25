# Wi-Fi comparison article implementation review

New route: `/articles/wifi/mesh-wifi-vs-extenders-vs-access-points`.

The supplied notes suggest a flat article path. The implementation follows Daniel's later-established preference for service folders on **new** articles. Existing article URLs are unchanged; the proposed flat route has not been published and does not need a migration redirect.

The approved Markdown and supplied implementation notes are retained in this directory as source references. `src/content/articles/wifi/meshWifiComparison.ts` stores the editorial content in order. A regression test compares every editorial word, including table cells and FAQ answers, against the supplied Markdown. HTML comments are excluded from reader-facing content.

The shared template supplies the hero, quick answer, contents, comparison table, nine FAQs, related articles, recent installations and enquiry CTA. Rich quick-answer content and paragraph breaks in intro/FAQ strings required the only template changes. The existing advertisement component, campaign configuration and analytics are reused. No article framework, invented case studies or new tracking provider was added. The supplied Deco image is used as an equipment illustration, without claiming it depicts a Blake Smart Solutions customer installation. The existing seven-ways Wi-Fi guide receives one reciprocal link; its original copy and metadata are retained.

## Image review

- **Hero:** `/images/solutions/wifi/sorrento-ceiling-wifi-access-point.webp`. Existing landscape installation image, referenced as a Blake Smart Solutions installation by the access-point service content. Alt text makes no additional property or construction claims.
- **Advertisement 1:** `/images/work-photos/WiFi/hocking-ceiling-wifi-access-points.webp`. Existing genuine Hocking installation, documented in recent Wi-Fi installations; distinct from the hero.
- **Advertisement 2:** `/images/solutions/wifi/wifi-survey-beaconsfield.png`. Existing photograph visually inspected: technician holding a wireless adapter and laptop during a survey. No readable network names, passwords, customer addresses or survey results are presented. This is a photograph of an assessment, not a claimed measurement.
- **Port Bouvard:** Daniel supplied the confirmed photograph from work order `J-2026-0095` during implementation. Added at the end of the case study using the supplied caption, which distinguishes the rooftop dish from the Deco units. EXIF/GPS, XMP/IPTC and comment metadata were removed losslessly; the encoded photograph is unchanged. The shared Next Image pipeline supplies responsive delivery.
- **Diagrams:** all three supplied SVGs copied byte-for-byte to `/images/articles/mesh-wifi-comparison/`. Their 960 × 520 aspect ratio is retained, with the supplied alt text/captions and links to full-size SVGs for mobile viewing.

### Additional supplied images

Daniel supplied three further assets during review:

- **Wired access point:** the image from work order `J-2026-0082` is placed at the end of the hardwired-access-point section. Caption describes the visible ceiling-mounted device without asserting property construction or performance results. EXIF metadata was removed losslessly.
- **Deco X55:** `deco.jpeg` from the supplied Doubleview work folder is placed in the Ethernet-backhaul section before “Hardwired Mesh vs Dedicated Access Points”. It is captioned as a Deco X55 in a home setting, without claiming this product-style image depicts Doubleview, Port Bouvard or a confirmed customer installation.
- **Heatmap:** the supplied Doubleview survey screenshot is placed at the end of the professional assessment section. Daniel explicitly approved a precise local redaction of the network name. Only pixels in the label rectangle (193, 574)–(272, 590) were changed; colours elsewhere, survey points, path and dBm legend remain identical to the source. The unredacted source was not copied to public assets. Caption identifies a single signal-level survey; no before/after result, band, test conditions or improvement is inferred.

These images retain their original aspect ratios and support full-image links. The heatmap is uncropped so that its legend remains visible.

A contrasting double-brick case study remains omitted because construction and additional job details have not been confirmed. No measured outcome is invented.

## Validation completed

- Production Webpack build, TypeScript, ESLint and existing test suite pass.
- Editorial regression test preserves every word and its ordering from the approved Markdown, including the ten comparison rows and all nine FAQ questions/answers. Only requested service hyperlinks are added to existing wording.
- Headless production browser checks pass at 320, 390, 768 and 1440 pixels, with no document overflow or runtime errors. The comparison table scrolls within its own labelled region on narrow screens. Diagrams keep their original proportions and link to the supplied full-size SVGs.
- All 15 unique internal destinations linked by the article respond successfully, including diagram assets. Canonical/OpenGraph, publication date, Daniel Blake authorship, Article/Breadcrumb/FAQ JSON-LD and the sitemap entry are verified.
- Both advertisement creatives record exactly one visible impression and one captured click in the local browser check. The existing enquiry form opens with the article's Wi-Fi message. No enquiry was submitted.
- Desktop/mobile screenshots were inspected for hero presentation, diagram and ad sizing, and the Port Bouvard photo/caption. Screenshots and the browser QA report are local validation artifacts under `/tmp/wifi-*`.

The additional image rollout was verified in the production browser at desktop and mobile sizes: all three supplied assets load, their displayed aspect ratios match the originals, and full-image links resolve. Both ad impression/click events, metadata/schema and the enquiry form still pass.
