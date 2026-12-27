# SEO and AI Search Tips

Sources: Rumahweb talk slides (photos, 19 Dec 2026), plus additions and corrections checked on 27 Dec 2026.

## 1. From the slides

### Technical engineering (machine access and infrastructure)
- **Crawlability and AI bot access:** don't block AI search crawlers in `robots.txt` or the firewall. The slide names OAI-SearchBot, Google-Extended and PerplexityBot (see the correction in section 3).
- **Rendering and indexability:** serve the main content as static HTML or SSR, without depending fully on JavaScript. Keep the DOM clean.
- **Server performance:** keep TTFB low so retrieval systems don't time out.
- **URLs and internal links:** use a clean hierarchy so bots can map how pages relate.
- **Access control files:** `robots.txt` and `sitemap.xml`.

### Editorial engineering (content and topical authority)
- **Content clusters:** one pillar page linked both ways with supporting articles.
  - Pillar: "What is hosting?"
  - Clusters: "How to use hosting", "Hosting vs VPS", "How to improve hosting security"
- **Topical authority:** cover one topic or problem thoroughly and in depth.
- **Intent-driven topics:** map real user questions to subheadings.
- **E-E-A-T and original insight:** show hands-on experience, case studies and your own research data.

### AI-friendly writing
- **Answer-first:** put the main conclusion in the first sentence.
- **Atomic content:** one subheading, one specific idea.
- **Evidence-backed:** support claims with numbers, tables and sources.

Hard to extract: a long paragraph that circles around the point. Easy to quote:

> **Key criteria for business hosting**
> - **Uptime:** at least 99.9% with a clear SLA
> - **Storage:** NVMe SSD for low latency
> - **Security:** SSL, WAF and automatic daily backups

### Structured data and entity consistency
- Use JSON-LD schema markup to remove ambiguity between brand, author and product names.
  - `Organization`: company identity and logo
  - `Article`: author credibility and Q&A
  - `Product`: service specs and reviews
- **Cross-source validation:** use `sameAs` to link your official site to social profiles and credible directories.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Your Brand",
  "url": "https://www.example.com",
  "logo": "https://www.example.com/logo.png",
  "foundingDate": "2026",
  "sameAs": [
    "https://www.linkedin.com/company/your-brand",
    "https://github.com/your-brand"
  ]
}
</script>
```

### RAG, grounding and citation
Flow: user query → retrieval → relevant sources → AI generation → answer with citation.

- **RAG:** searches external information before writing the answer.
- **Grounding:** ties claims to factual sources to reduce hallucination.
- **Citation:** a reference link the user can follow.
- Not every AI system uses the same architecture.

## 2. Extra tips

### Basics
- Give every page a unique, descriptive `<title>`, one clear `<h1>` and a useful meta description.
- Set a canonical URL, use HTTPS and pick one hostname (www or non-www).
- Make the site work well on mobile.
- Add descriptive `alt` text and compress images.
- Use readable URLs and descriptive link text.
- Check for accidental `noindex` tags before launch.

### Speed targets (Core Web Vitals)
- LCP ≤ 2.5 s
- INP ≤ 200 ms
- CLS ≤ 0.1
- TTFB: aim for about 0.8 s or less

### Measure
- Set up Google Search Console and Bing Webmaster Tools, then submit your sitemap.
- Use URL Inspection to see what Googlebot actually renders.
- Check server logs to confirm which bots reach the site.
- Update outdated pages and merge ones that compete for the same query.

### Off-site and local
- Earn links and mentions by publishing things worth citing. Don't buy or fake them.
- For a physical business, keep a Google Business Profile with a consistent name, address and phone number.

## 3. Corrections and caveats
- **Google-Extended is not a search crawler.** It is a `robots.txt` token for Gemini training and grounding. It doesn't control Google Search or AI Overviews; Googlebot rules and snippet controls do.
- **Search bots and training bots are separate.** You can allow search while opting out of training.
- **Google says no special AI tricks are needed** for AI Overviews and AI Mode: no `llms.txt`, AI-specific markup, content chunking or AI-only rewrites. Write clear sections for readers.
- **Structured data isn't required for AI features.** It still helps with rich results, and it must match the visible text.
- Only list `sameAs` profiles that really exist and are yours.

Example `robots.txt` (allows AI search, blocks some training):

```
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
Allow: /

User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
Disallow: /

User-agent: *
Allow: /

Sitemap: https://www.example.com/sitemap.xml
```

Blocking Google-Extended can also reduce citations in the Gemini app.

## References
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://www.searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/575026/
- https://www.searchenginejournal.com/complete-crawler-list-for-ai-user-agents-nov-2026/588766/
