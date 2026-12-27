# Arenco

A statically exported Indonesian landing page for Arenco gula aren cair.

## Run locally

Install dependencies with `bun install`, then run `bun dev`.

## Build and verify

Run `bun run build` to produce the static site in `out/`. Bun reserves
`bun build` for its own bundler, so use `bun run build` for the Next.js script.
Run `bun scripts/verify-export.mjs` and `bun run lint` to check the export.

Serve `out/` with a static host. For a local preview, run
`python3 -m http.server 4173 --directory out`. Enable gzip or Brotli on the
host for HTML, CSS, JavaScript and SVG.

## Before publishing

Edit `lib/config.ts` to set the price in IDR, pickup location including city,
and the full public site URL. The WhatsApp number currently follows the
number supplied in AGENTS.md. Confirm it is the intended destination.

The supplied photo shows the syrup before bottling. To replace it with a
filled-bottle photo, update `public/gula-aren-sebelum-dikemas.webp` and the
image dimensions, alt text and caption in `app/page.tsx`. Rebuild the social
preview with `node scripts/generate-og.mjs`.

The canonical URL, sitemap entry and absolute Open Graph image URL are
populated when `SITE_URL` is set. Rebuild after changing configuration.

The brand mark is adapted from the supplied standalone logo.

The local typeface is a subset of Ubuntu Sans, renamed Arenco Sans.
Its license is included in `app/fonts/LICENSE.txt`.

## Search visibility

The exported page includes canonical and social metadata, connected
Organization, WebSite, WebPage, Product and FAQPage JSON-LD, and visible
Indonesian answers. The FAQ markup mirrors the page content. Google limits
FAQ rich results to certain authoritative government and health sites.

After publishing, verify the domain in Google Search Console and Bing
Webmaster Tools, submit `https://arenco.netlify.app/sitemap.xml`, and inspect
the homepage URL. Keep the price and pickup details current in
`lib/config.ts` and rebuild after changes. Search rankings and AI citations
are not guaranteed.
