import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const outDir = path.join("public", "projects");

async function normalizeSquare(input, output, size = 256, background = "#ffffff") {
  await sharp(input)
    .resize(size, size, {
      fit: "contain",
      background,
    })
    .png()
    .toFile(output);
  console.log("wrote", output);
}

// DocShape: official logo on white square tile
await normalizeSquare(
  path.join(outDir, "docshape-logo.png"),
  path.join(outDir, "docshape-card.png"),
  320,
  "#ffffff",
);

// BigWash: official mark
await normalizeSquare(
  path.join(outDir, "bigwash-logo.png"),
  path.join(outDir, "bigwash-card.png"),
  256,
  "#000000",
);

// Seller Margin: recreate clean mark from provided bars crop
const sellerSvg = Buffer.from(`
<svg width="320" height="320" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
  <rect width="320" height="320" rx="28" fill="#3d5a80"/>
  <g fill="#f4c430">
    <rect x="78" y="150" width="42" height="90" rx="8"/>
    <rect x="139" y="110" width="42" height="130" rx="8"/>
    <rect x="200" y="70" width="42" height="170" rx="8"/>
  </g>
  <text x="160" y="278" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="700" fill="#ffffff">Seller Margin</text>
</svg>
`);

await sharp(sellerSvg).png().toFile(path.join(outDir, "seller-margin-card.png"));
console.log("wrote public/projects/seller-margin-card.png");

for (const file of fs.readdirSync(outDir)) {
  if (file.endsWith(".tmp") || file.endsWith(".ico")) {
    fs.unlinkSync(path.join(outDir, file));
  }
}
