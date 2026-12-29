// Refresh the static share cards and legacy favicon after a branding or page change.
// No browser is needed on the hosting provider.
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import sharp from "sharp";
import { pages } from "../src/content.mjs";

const data = async (file, type) => `data:${type};base64,${(await readFile(file)).toString("base64")}`;
const display = await data("node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2", "font/woff2");
const mono = await data("node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", "font/woff2");
const cards = {
  home: ["Jonny", "Porter", "AI developer & QA engineer"],
  lab: ["Teach", "my AI", "Interactive inbox classifier"],
  calculator: ["Automation", "calculator", "Estimate your time savings"],
  "hawk-aerie": ["Hawk", "Aerie", "Voice notes to field tasks"],
  hypergravity: ["Hypergravity", "", "Steering local AI agents"],
  deckel: ["Deckel", "", "Checking AI code changes"],
  ruinsong: ["Ruinsong", "", "A browser action RPG", "dragon"],
  "ai-automation": ["AI", "automation", "For small businesses"],
  "custom-software": ["Custom", "software", "Apps & internal tools"],
  "qa-automation": ["QA & test", "automation", "Playwright & TypeScript"],
  photography: ["Idaho", "photography", "Portraits, events & brands", "camera"],
};
await mkdir("public/images/social", {recursive: true});
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const entry of pages) {
    const id = entry.slug || entry.kind;
    const [line1, line2, caption, print = "robot"] = cards[id];
    const image = await data(`public/images/art/${print}.webp`, "image/webp");
    await page.setContent(`<!doctype html>
      <style>
        @font-face {font-family: Anton; src: url(${display})}
        @font-face {font-family: Mono; src: url(${mono})}
        body {margin:0; background:#fef3e3; color:#191916; text-transform:uppercase; font:20px Mono}
        img {position:absolute; bottom:0; right:0; width:900px; mask-image:linear-gradient(90deg,transparent,black 29%)}
        main {position:relative; padding:59px; height:630px; box-sizing:border-box; display:flex; flex-direction:column; align-items:start; justify-content:space-between}
        h1 {margin:0; font:156px/1 Anton; letter-spacing:-.015em; white-space:nowrap}
        i,b {display:inline-block; background:#ff4d19; width:.16em; aspect-ratio:1; border-radius:50%; margin-left:.03em}
        b {width:12px; margin-right:9px; vertical-align:1px}
      </style>
      <img src="${image}" alt="">
      <main><div><b></b> JonnyPorter.com</div>
      <h1>${line1}${line2 ? "<br>" + line2 : ""}<i></i></h1>
      <div>${caption}</div></main>`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await document.images[0].decode();
      const heading = document.querySelector("h1");
      while (heading.offsetWidth > 508) heading.style.fontSize = (parseInt(getComputedStyle(heading).fontSize) - 1) + "px";
    });
    await page.screenshot({ path: `public/images/social/${id}.jpg`, quality: 86 });
  }
} finally {
  await browser.close();
}

// One PNG-encoded icon in a conventional ICO directory.
const icon = await sharp("public/icon.svg").resize(64,64,{fit:"contain", background:"#fff4e4"}).png().toBuffer();
const header = Buffer.from([0,0,1,0,1,0,64,64,0,0,1,0,32,0,0,0,0,0,22,0,0,0]);
header.writeUInt32LE(icon.length,14);
await writeFile("public/favicon.ico", Buffer.concat([header, icon]));
// Keep existing links to the original homepage card valid.
await sharp("public/images/social/home.jpg").png({palette: true}).toFile("public/og.png");
