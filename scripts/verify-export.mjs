import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { orderUrl, PRICE, SITE_URL } from "../lib/config.ts";
import { faq, SITE_DESCRIPTION, SITE_TITLE } from "../lib/seo.ts";

const html = await readFile("out/index.html", "utf8");
const content = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
assert.match(content, /<html[^>]*lang="id"/);
assert.equal((content.match(/<h1\b/g) ?? []).length, 1);
for (const text of [
  "Gula aren cair", "homemade.", "Kopi susu", "Es cendol", "Pancake",
  "Masakan", "Tester gratis", "Simpan di kulkas", "Apa itu Arenco?",
  "Berapa ukuran botolnya?", "Berapa harganya?", "Bagaimana cara menyimpannya?",
  "Bagaimana cara pesan?", "Di mana bisa ambil pesanan?", "Ringkasan pesanan",
  "Jumlah botol", "Area pickup",
]) assert.ok(content.includes(text), `Missing prerendered text: ${text}`);

const product = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "null");
assert.equal(product["@context"], "https://schema.org");
const graph = product["@graph"];
const entity = (type) => graph.find((node) => node["@type"] === type);
const item = entity("Product");
assert.equal(item.size, "500 ml");
assert.equal(item.brand["@id"], entity("Organization")["@id"]);
assert.equal("aggregateRating" in item, false);
assert.equal("review" in item, false);
if (PRICE === null) assert.equal("offers" in item, false);
else {
  assert.equal(item.offers.price, PRICE);
  assert.equal(item.offers.priceCurrency, "IDR");
}
assert.equal(entity("WebPage").mainEntity["@id"], item["@id"]);
assert.equal(entity("WebPage").hasPart["@id"], entity("FAQPage")["@id"]);
assert.equal(entity("FAQPage").mainEntity.length, faq.length);
for (const [index, [question, answer]] of faq.entries()) {
  const entry = entity("FAQPage").mainEntity[index];
  assert.equal(entry.name, question);
  assert.equal(entry.acceptedAnswer.text, answer);
  assert.ok(content.includes(answer), `Missing visible answer: ${question}`);
}
assert.ok(content.includes(`<title>${SITE_TITLE}</title>`));
assert.ok(content.includes(SITE_DESCRIPTION));
if (SITE_URL) {
  const canonical = content.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical);
  assert.equal(new URL(canonical).href, new URL(SITE_URL).href);
  assert.ok(content.includes(new URL("/og.jpg", SITE_URL).toString()));
}
for (const quantity of [1, 2, 10, 999]) {
  const url = new URL(orderUrl(quantity));
  assert.equal(url.hostname, "wa.me");
  assert.equal(url.searchParams.get("text"), `Halo Arenco, saya mau pesan ${quantity} botol 500 ml.`);
}
assert.match(await readFile("out/robots.txt", "utf8"), /Allow: \//i);
const sitemap = await readFile("out/sitemap.xml", "utf8");
if (SITE_URL) assert.ok(sitemap.includes(SITE_URL));
console.log("Export, product metadata, robots, sitemap and order URLs verified.");
