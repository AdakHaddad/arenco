import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#FBF8F2"/>
  <g font-family="Ubuntu,Arial,sans-serif">
    <text x="64" y="158" font-size="52" font-weight="700" fill="#2F5D3A">arenco</text>
    <text x="64" y="290" font-size="66" font-weight="700" fill="#3B1F10">Gula aren cair</text>
    <text x="64" y="369" font-size="66" font-weight="700" fill="#2F5D3A">homemade.</text>
    <text x="64" y="445" font-size="27" fill="#655346">Botol 500 ml</text>
  </g>
</svg>`);
const photo = await sharp("public/gula-aren-sebelum-dikemas.webp")
  .resize(570, 590, { fit: "cover" }).png().toBuffer();
await writeFile("public/og.jpg", await sharp(background)
  .composite([{ input: photo, left: 610, top: 20 }])
  .jpeg({ quality: 82, mozjpeg: true }).toBuffer());
