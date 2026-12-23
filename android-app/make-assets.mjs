#!/usr/bin/env node
/**
 * Generates the Android launcher icons and splash screens from the PWA icons
 * in ../public/icons. Run from android-app after `cap add android`.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const res = path.resolve(here, "android/app/src/main/res");
const icons = path.resolve(here, "..", "public/icons");
const icon512 = path.join(icons, "icon-512.png");
const maskable512 = path.join(icons, "icon-maskable-512.png");
const BRAND = { r: 0x15, g: 0x80, b: 0x3d, alpha: 1 };
const LAUNCH_BG = { r: 0xf0, g: 0xfd, b: 0xf4, alpha: 1 };

const densities = {
  mdpi: { legacy: 48, foreground: 108 },
  hdpi: { legacy: 72, foreground: 162 },
  xhdpi: { legacy: 96, foreground: 216 },
  xxhdpi: { legacy: 144, foreground: 324 },
  xxxhdpi: { legacy: 192, foreground: 432 },
};

function circleMask(size) {
  return Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`,
  );
}

for (const [density, { legacy, foreground }] of Object.entries(densities)) {
  const dir = path.join(res, `mipmap-${density}`);
  if (!existsSync(dir)) continue;
  await sharp(icon512).resize(legacy, legacy).png().toFile(path.join(dir, "ic_launcher.png"));
  await sharp(icon512)
    .resize(legacy, legacy)
    .composite([{ input: circleMask(legacy), blend: "dest-in" }])
    .png()
    .toFile(path.join(dir, "ic_launcher_round.png"));
  await sharp(maskable512).resize(foreground, foreground).png().toFile(path.join(dir, "ic_launcher_foreground.png"));
}

// Adaptive icon background matches the maskable icon's emerald so the two blend.
const colorsXml = path.join(res, "values/colors.xml");
if (existsSync(colorsXml)) {
  writeFileSync(
    colorsXml,
    readFileSync(colorsXml, "utf8").replace(
      /(name="ic_launcher_background">)#[0-9A-Fa-f]{6}/,
      `$1#15803d`,
    ),
  );
}

// Splash screens: brand background with the logo centered.
const logo = await sharp(icon512).resize(256, 256).png().toBuffer();
for (const entry of [
  "drawable",
  "drawable-land-mdpi", "drawable-land-hdpi", "drawable-land-xhdpi", "drawable-land-xxhdpi", "drawable-land-xxxhdpi",
  "drawable-port-mdpi", "drawable-port-hdpi", "drawable-port-xhdpi", "drawable-port-xxhdpi", "drawable-port-xxxhdpi",
]) {
  const file = path.join(res, entry, "splash.png");
  if (!existsSync(file)) continue;
  const meta = await sharp(file).metadata();
  const size = Math.round(Math.min(meta.width, meta.height) * 0.34);
  const scaled = await sharp(icon512).resize(size, size).png().toBuffer();
  await sharp({
    create: { width: meta.width, height: meta.height, channels: 4, background: LAUNCH_BG },
  })
    .composite([{ input: scaled, gravity: "center" }])
    .png()
    .toFile(file);
  console.log("splash", entry, meta.width, "x", meta.height, "logo", size);
}

console.log("Android icons and splash screens generated.");
