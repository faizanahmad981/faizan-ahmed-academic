import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

async function makeCircular(size, outPath) {
  const src = path.join("public", "profile.jpg");
  const r = size / 2;
  const svg = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><circle cx="${r}" cy="${r}" r="${r}" fill="white"/></svg>`,
  );

  await sharp(src)
    .resize(size, size, { fit: "cover", position: "top" })
    .composite([{ input: svg, blend: "dest-in" }])
    .png()
    .toFile(outPath);

  console.log("wrote", outPath);
}

await makeCircular(512, "app/icon.png");
await makeCircular(180, "app/apple-icon.png");
await makeCircular(32, "public/favicon-32.png");

for (const file of ["app/icon.jpg", "app/favicon.ico"]) {
  if (fs.existsSync(file)) {
    fs.unlinkSync(file);
    console.log("removed", file);
  }
}
