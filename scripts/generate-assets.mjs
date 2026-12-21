import { readFile } from "node:fs/promises";
import sharp from "sharp";

const favicon = await readFile("public/favicon.svg");
await sharp(favicon).resize(32, 32).png().toFile("public/favicon.ico");

const ogImage = await readFile("src/assets/og-image.svg");
await sharp(ogImage).png().toFile("public/og-image.png");

console.log("Generated public/favicon.ico and public/og-image.png");
