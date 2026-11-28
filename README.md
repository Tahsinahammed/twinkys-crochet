# Twinkys Crochet

Premium, inquiry-only brand website for Twinkys Crochet. Visitors browse handmade
crochet creations and start a personal conversation on WhatsApp or Instagram —
there is no cart, checkout, payment or customer account anywhere in the project.

Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide React.

## Quickstart

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # standalone ESLint gate
```

## Verification harnesses

Every harness is preset-driven: pass one preset name to assert only that concern.
Served presets start the production build on their own loopback port and stop it
afterwards, so run `npm run build` once first.

```bash
node scripts/verify-seo.mjs <metadata|sitemap|robots|images|dynamic|pages>
node scripts/verify-a11y.mjs <semantics|breakpoints|keyboard|uatdoc>
node scripts/verify-launch.mjs <interactions|commerce|launchdocs|all>

node scripts/verify-foundation.mjs
node scripts/verify-content.mjs
node scripts/verify-shell.mjs
node scripts/verify-homepage.mjs <hero|product|carousel|story|contactbase|contact>
node scripts/verify-catalog.mjs <collection|collectionshell|category|allcategories|categoryshell|product|allproducts|encoding>
node scripts/verify-supporting.mjs <customorders|customorderlogic|customordersfull|ourstory|gallery|contact|instagram|faq|shipping|allsupporting|accordion>
node scripts/verify-motion.mjs <reveal|card|carousel|yarn|decorations|transitions|buttons|reducedmotion|allmotion>
```

## Content layout

All editable content is typed and centralized; edit data files, not components.

- `src/config/site.ts` — brand name, WhatsApp number, Instagram URL, `siteUrl`, email placeholder, navigation.
- `src/data/` — products, categories, testimonials, gallery, announcements, homepage copy, supporting-page copy, FAQ and shipping copy.
- `src/data/images.ts` — the only module that hardcodes served image paths; curated WebP manifest with dimensions and alt text.
- `src/types/content.ts` — shared content contracts, deliberately with no price field.

Sample products, testimonials and gallery items are clearly labelled until the
owner supplies real content. Prices are never fixed: every surface uses the
"Ask for price" WhatsApp inquiry.

## Before launch

1. **Set the real origin.** Edit `siteUrl` in `src/config/site.ts` to the actual
   deployment origin (for example `https://your-real-domain.example`). Use a
   full `https://` URL — no protocol-less value and no invented domain. The
   current `https://twinkyscrochet.example` is a deliberate stand-in; it also
   feeds canonical metadata, `sitemap.xml`, `robots.txt` and product inquiry links.
2. **Rebuild** with `npm run build`, then verify `/sitemap.xml` lists the real
   origin and a served product page contains a matching canonical `<link>`.
3. **Finish owner copy and checks.** Replace the editable email placeholder
   `hello@twinkyscrochet.example`, supply final FAQ and Shipping & Delivery
   wording, and complete the human-only browser checklist in
   `.planning/LAUNCH-UAT.md` via `/gsd-verify-work`.

## Known warning

The pinned `next@16.4.3` emits a one-time security upgrade advisory on the first
build of a run; rebuilds pass on retry. No upgrade was applied during v1.0 — see
`.planning/LAUNCH-REPORT.md` for the full record and recommendation.
