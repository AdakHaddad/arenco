import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { orderUrl, PRICE, SITE_URL } from "../lib/config.ts";

const html = await readFile("out/index.html", "utf8");
const content = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
assert.match(content, /<html[^>]*lang="id"/);
assert.equal((content.match(/<h1\b/g) ?? []).length, 1);
for (const text of [
  "Gula aren cair", "homemade.", "Kopi susu", "Es cendol", "Pancake",
  "Masakan", "Tester gratis", "Simpan di kulkas", "Apa itu Arenco?",
  "Berapa ukuran botolnya?", "Berapa harganya?", "Bagaimana cara menyimpannya?",
  "Bagaimana cara pesan?", "Di mana bisa ambil pesanan?", "Ringkasan pesanan",
  "Jumlah botol", "Lokasi pickup",
]) assert.ok(content.includes(text), `Missing prerendered text: ${text}`);

const product = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "null");
assert.equal(product["@type"], "Product");
assert.equal(product.brand.name, "Arenco");
assert.equal("aggregateRating" in product, false);
assert.equal("review" in product, false);
if (PRICE === null) assert.equal("offers" in product, false);
else {
  assert.equal(product.offers.price, PRICE);
  assert.equal(product.offers.priceCurrency, "IDR");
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
