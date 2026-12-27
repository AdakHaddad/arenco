import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const bottle = (await readFile("public/bottle-illustration.svg", "utf8"))
  .replace("<svg ", '<svg x="600" y="28" width="590" height="560" ');
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FBF8F2"/>
  <rect x="590" y="18" width="592" height="594" rx="28" fill="#F4D58C"/>
  ${bottle}
  <g font-family="Ubuntu,Arial,sans-serif">
    <text x="64" y="158" font-size="52" font-weight="700" fill="#2F5D3A">arenco</text>
    <text x="64" y="290" font-size="66" font-weight="700" fill="#3B1F10">Gula aren cair</text>
    <text x="64" y="369" font-size="66" font-weight="700" fill="#2F5D3A">homemade.</text>
    <text x="64" y="445" font-size="27" fill="#655346">Botol 500 ml</text>
  </g>
</svg>`;
await writeFile("public/og.png", await sharp(Buffer.from(card)).png({ palette: true, quality: 90 }).toBuffer());
