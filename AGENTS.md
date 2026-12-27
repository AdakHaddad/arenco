# AGENTS.md: Arenco landing page

## Goal
A single-page site for Arenco, homemade liquid gula aren sold in 500 ml bottles.
The one job of the page: get a visitor to order through WhatsApp.

## Stack
- Next.js (latest stable, App Router, TypeScript), statically exported with `output: 'export'`.
- Server Components by default. Only the quantity picker and order button are client components.
- `next/image` with `images: { unoptimized: true }` (static export); compress photos beforehand.
- `next/font` for the typeface.
- Mobile first (360 px wide). Total page weight under 500 KB.

## SEO, AEO and GEO
- All text, including answers, is present in the pre-rendered HTML.
- `<html lang="id">`, one `h1`, semantic headings.
- Metadata API: title, description, canonical URL, Open Graph image (for Facebook and WhatsApp previews).
- `app/sitemap.ts` and `app/robots.ts` (allow crawling), each with `export const dynamic = 'force-static'`.
- JSON-LD `Product` with `Offer` (IDR). Omit the offer while the price is TODO. No ratings or reviews.
- A visible FAQ with short, direct answers: what it is, size, price, how to store it, how to order, where to pick up.
- State the brand, product and city in plain sentences that make sense when quoted alone.

## Language
All visitor-facing text in casual, polite Indonesian.

## Config
Keep these in `lib/config.ts`. Never invent values.
- `PRICE`: TODO
- `WHATSAPP_NUMBER`: TODO, international format (62...)
- `PICKUP_LOCATION`: TODO, including the city
- `SITE_URL`: TODO

While a value is TODO, show a visible placeholder.

## Page order
1. Hero: name, "Gula aren cair homemade", bottle photo, price, order button.
2. Uses: kopi susu, es cendol, pancake, masakan.
3. Free tester: one spoonful before buying, in person at pickup or COD.
4. Storage: keep refrigerated, especially after opening.
5. FAQ.
6. Order: quantity picker (minimum 1), running total, WhatsApp button, pickup location.

## Order button
Open `https://wa.me/6289654630320?text=<encoded message>` with:
"Halo Arenco, saya mau pesan <qty> botol 500 ml."

## Design
- Original identity: a syrup drop with an aren palm leaf, and "arenco" in rounded lowercase.
- Do not imitate the logo, colors or wordmark of Aramco or any other company.
- Colors: deep brown `#3B1F10`, palm green `#2F5D3A`, gold `#D89B2B`, off-white `#FBF8F2`.
- Type: one rounded sans family with a system fallback.
- The bottle photo is the focal point. No carousels or decorative animation.

## Content rules
- No claims about health, "100% asli", "tanpa pengawet", halal, BPOM or P-IRT
  unless the owner confirms them.
- No made-up testimonials, ratings or stock counts.
- Use a labeled placeholder until a real bottle photo is supplied.

## Done when
- `next build` succeeds and the exported HTML contains all the text.
- No horizontal scroll at 360 px.
- Quantity, total and WhatsApp message agree.
- Buttons work by keyboard and have visible focus.
- Text contrast meets WCAG AA.