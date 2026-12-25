# Codex implementation brief

Implement the supplied Markdown as a new educational article for Blake Smart Solutions. Inspect the existing Next.js repository and follow the shared article documentation (`docs/articles.md`). Reuse the live Starlink article implementation and the existing `ArticlePageTemplate` and `ArticleAdvertisement` components; do not create a second article framework or change unrelated articles.

## Article
- Use the approved article text and section structure in `mesh-wifi-vs-extenders-vs-access-points.md`. The HTML comments are implementation instructions, not reader-facing content.
- Route: `/articles/mesh-wifi-vs-extenders-vs-access-points`
- SEO title: Mesh Wi-Fi vs Extenders vs Access Points | Perth
- Meta description: Struggling with Wi-Fi in your Perth home? Compare mesh Wi-Fi, extenders and hardwired access points to find the best solution for your property.
- Supply the quick answer in the existing template slot, the comparison in its table component, and the nine FAQ questions and answers in its FAQ component. Avoid duplicated visible headings or content.
- Use the actual publication date and the existing author and Article, Breadcrumb and FAQ schema helpers. Give sections stable IDs and generate contents navigation. Include relevant recent Wi-Fi installations, related articles and an enquiry CTA.
- Confirm that internal links resolve. Known destinations referenced in the draft include the main Wi-Fi service, recent Wi-Fi installations, shed/workshop connectivity and Starlink installation. Find the exact page routes for data cabling, access point installation and outdoor Wi-Fi in the repository before linking; do not invent routes.
- Add a reciprocal contextual link from the existing seven-ways-to-fix-Wi-Fi article if appropriate. Avoid rewriting its other content.
- Preserve the editorial voice. Do not fill placeholders with AI-generated photographs or invented measurements, jobs or testimonials. If a genuine optional asset or case is unavailable, omit it. If one of the ad images is missing, use a suitable distinct existing Blake Smart Solutions photograph or flag for Daniel's review.

## Diagrams

Use the original SVGs supplied in `diagrams/`. They are deliberately product-agnostic schematic illustrations, not measured floor plans. Copy them into an appropriate article asset folder, preserve their aspect ratio and render with accessible alt text and captions as marked in the Markdown. The files are self-contained and have no remote dependencies. Check the diagrams are legible on mobile; offer an enlarged view if necessary using the existing site's image functionality.

| File | Placement |
| --- | --- |
| wifi-extender.svg | After the extender explanation, before “When Does a Wi-Fi Extender Make Sense?” |
| wireless-mesh.svg | After the wireless backhaul explanation, before “Is Adding More Mesh Nodes Always Better?” |
| hardwired-access-points.svg | After the access point explanation, before “What About Power?” |

Colours and line styles are consistent: amber dashed = wireless link/backhaul; teal solid = Ethernet backhaul; blue dotted = Wi-Fi to a client. The three illustrations use the same conceptual house layout.

## Inline advertisements

Use the existing visual advertisement component, with unique placement / creative identifiers and existing impression and click analytics. Configure the shared Wi-Fi campaign(s) using the existing central configuration and override the copy only if supported by the current implementation. Both ads use images; no further website-wide ad changes are requested.

### Advertisement 1
- Placement: after “Why Full Wi-Fi Bars Don't Always Mean Fast Internet”, before “Why Perth Homes Can Be Particularly Difficult for Wi-Fi”.
- Image position: left on desktop.
- Service label: Professional Wi-Fi installation
- Heading: Stop buying Wi-Fi equipment that doesn't fix the problem.
- Description: Mesh systems, hardwired access points and reliable whole-home Wi-Fi. Designed around your Perth property.
- Button: Explore Wi-Fi solutions
- Link: `/wifi-solutions-perth`
- Photo: a genuine installed indoor access point, different from the hero and other adjacent article images.
- Suggested placement ID: `after-full-wifi-bars`

### Advertisement 2
- Placement: after “Which Wi-Fi Solution Should You Choose?”, before “Is a Professional Wi-Fi Assessment Worth It?”
- Image position: right on desktop.
- Service label: Perth Wi-Fi assessments
- Heading: Not sure what your home actually needs?
- Description: We'll assess your existing network, identify coverage problems and recommend the right solution for your property.
- Button: Find your Wi-Fi solution
- Link: `/wifi-solutions-perth` (or the existing dedicated assessment service if confirmed).
- Photo: a genuine assessment photograph, technician working with a laptop, or an anonymised NetSpot heatmap. Do not reuse the same image immediately nearby.
- Suggested placement ID: `after-choose-wifi-solution`

No unapproved pricing, third-party ads or new tracking systems. Do not put an ad immediately above or below an editorial image. Preserve the existing responsive styling, reserved image space and tracking.

## Photo checklist

Reuse suitable original work photos already in the repository where possible. Remove or obscure any sensitive customer information, network names, identifying addresses or passwords in photographs/screenshots before publishing.

| Priority | Image | Desired shot | Use / caption |
| --- | --- | --- | --- |
| Essential for preferred layout | Hero | A wide, landscape photo of a genuine indoor access point installation, preferably showing both the AP and the room. | Article hero; use a truthful description of the pictured installation. |
| Essential for first inline ad | Indoor AP | A different, clear installed ceiling/wall access point or technically tidy network cabinet photograph. | First ad; crop to suit existing layout. |
| Essential for second inline ad | Wi-Fi assessment | A technician surveying a network, a laptop with survey results or an anonymised real heatmap (distinct from editorial visuals). | Second ad. |
| Already available | Port Bouvard rooftop Starlink | The photograph Daniel already has from that job. | Caption the dish installation, not the Deco mesh installation. The article text explains the three X55 units. |
| Optional | Actual Deco equipment | Photograph from another mesh job or a neutral photograph of Blake Smart Solutions' own Deco kit. | Explain mesh hardware; caption the actual context. No claim that it depicts Port Bouvard unless it does. |
| Optional, valuable | Double-brick / wired AP | An installed ceiling AP in a confirmed double-brick property; ideally include a wider room photograph and short job details. | Contrasting installation case; only add before/after performance if documented. |
| Optional, valuable | NetSpot heatmap | Anonymised screenshot from a real Wi-Fi survey, preferably matching before/after measurements in the same property. | Assessment section; label what was measured, units, and conditions if known. No invented results. |

For the optional contrasting hardwired case, ask Daniel for property type/suburb (no full address), original problem, AP count and models, backhaul/cabling approach and observed outcome. If available, use one or two measured speeds or a before/after heatmap with the same test locations. The current article is publishable without this additional case; don't insert generic claims as if they were customer outcomes.

## Checks before deployment
- Desktop/mobile layout, table overflow, readable diagrams and sensible cropping.
- Use the template's hero/inline image slots and don't inadvertently duplicate the quick answer, FAQ or image content.
- Check all internal links, metadata, canonical, breadcrumb and Article/FAQ schema, and both ad click/impression events.
- Keep the existing Starlink articles and website-wide components unchanged.
