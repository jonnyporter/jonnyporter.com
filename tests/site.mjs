// Production smoke checks. Build first. No requests to client or social sites.
import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import { preview } from "vite";
import { pages, origin, calculator, photoEmail, businessEmail } from "../src/content.mjs";

const server = await preview({preview:{host:"127.0.0.1",port:5627,strictPort:true}});
const baseURL = "http://127.0.0.1:5627";
const errors = [];
const browser = await chromium.launch({channel:"chrome"});
const context = await browser.newContext({baseURL, reducedMotion:"reduce"});
context.setDefaultTimeout(7000);
await context.route("**/*", route => {
  if (route.request().url().startsWith(baseURL)) return route.continue();
  errors.push("Unexpected outbound request " + route.request().url());
  return route.abort();
});
context.on("page", page => {
  page.on("pageerror", error => errors.push(page.url() + " " + error.message));
  page.on("console", msg => {if(msg.type() === "error") errors.push(page.url() + " " + msg.text().slice(0,250));});
  page.on("response", response => {if (response.status() >= 400) errors.push(response.status() + " " + response.url());});
});

async function scan(page, route) {
  await page.goto(route, {waitUntil:"networkidle"});
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img=> {img.loading="eager";return img.decode();}));
  });
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), origin + route);
  assert.equal(await page.locator("main").count(),1);
  for (const width of [1440, 1280, 1024, 768, 701, 390, 320]) {
    await page.setViewportSize({width, height:900});
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) errors.push(`${route} overflow by ${overflow} at ${width}px`);
  }
  await page.addScriptTag({path:"node_modules/axe-core/axe.min.js"});
  for (const width of [375,1280]) {
    await page.setViewportSize({width, height:800});
    const violations = await page.evaluate(async () => {
      const check = await window.axe.run({runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}});
      return check.violations.map(v=> [v.id, v.nodes.slice(0,3).map(n=>[n.target.join(" "),n.failureSummary])]);
    });
    for (const v of violations) errors.push(route + " " + width + " " + JSON.stringify(v));
  }
  console.log("Checked", route);
}

async function actions(page) {
  await page.goto("/");
  const btn = name => page.getByRole("button",{name,exact:true});
  await btn("Next illustration").click();
  await page.locator('.art img[src$="dragon.webp"]').waitFor();
  await btn("Previous illustration").click();
  await btn("Previous illustration").click();
  await page.locator('.art img[src$="camera.webp"]').waitFor();
  await btn("Games").click();
  assert.equal(await page.locator(".project-card").count(),1);
  await btn("AI tools").click();
  assert.equal(await page.locator(".project-card").count(),3);
  await btn("All").click();
  assert.equal(await page.locator(".project-card").count(),4);
  const formLink = page.getByRole("link",{name:"Start a project"});
  assert.match(await formLink.getAttribute("href"), /porteridaho.com\/contact\?topic=ai&/);
  await btn("Custom software").click();
  assert.match(await formLink.getAttribute("href"), /topic=app&/);
  await btn("QA & test automation").click();
  assert.match(await page.locator(".contact .btn").getAttribute("href"), /^mailto:jonny@porteridaho.com\?subject=QA/);
  await btn("Photography").click();
  assert.match(await page.locator(".email-row a").getAttribute("href"), new RegExp("mailto:"+photoEmail));
  await btn("AI automation").click();
  assert.equal(await page.locator(".email-row a").textContent(),businessEmail);
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {value:{ writeText:async text => { window.copied = text; } }}));
  await btn("Copy email address").click();
  assert.equal(await page.evaluate(() => window.copied),businessEmail);
  await page.getByText("Email copied").waitFor();
  await page.setViewportSize({width:390,height:844});
  await btn("Open menu").click();
  await page.keyboard.press("Escape");
  await btn("Open menu").click();
  await page.locator("#nav").getByText("AI Lab").click();
  await page.waitForURL("**/ai-lab/");
  await btn("Mystery").click();
  await page.getByText("Human review",{exact:true}).waitFor();
  await btn("Teach").click();
  await page.locator("#message").fill("Another spinning beachball");
  assert.equal(await page.locator(".result strong").textContent(),"Bugs");
  await btn("Reset").click();
  await btn("Mystery").click();
  assert.equal(await page.locator(".result strong").textContent(),"Human review");
  await page.goto(calculator.path);
  const report = page.locator(".estimate strong");
  assert.equal(await report.textContent(),"15 hr 10 min");
  await page.locator(".calc-fields input").first().fill("0");
  assert.equal(await report.textContent(),"2 hr 10 min");
  await page.getByText("Estimated time added per month").waitFor();
  await btn("Reset example").click();
  const download = page.waitForEvent("download");
  await page.getByText("Download project brief").click();
  assert.match(await readFile(await (await download).path(), "utf8"), /15 hr 10 min/);
  await page.goto("/services/qa-automation/#engineer");
  await page.locator("#terminal-input").fill("whoami");
  await page.locator("#terminal-input").press("Enter");
  await page.getByText(/Jonny Porter, QA Engineer/).waitFor();
  await page.goto("/photography/#camera");
  await page.locator(".vf-stage").scrollIntoViewIfNeeded();
  await btn("Astro").click();
  await page.locator(".vf-shutter:enabled,.vf-fallback").first().waitFor();
  if (await page.locator(".vf-fallback").count()) console.log("No WebGL, camera fallback visible.");
  else {
    await btn("Press the shutter").click();
    await page.locator(".vf-frame img").waitFor();
    await btn("Clear the roll").click();
    assert.equal(await page.locator(".vf-frame img").count(), 0);
    console.log("WebGL camera captured a shot.");
  }
  console.log("Interactive checks completed.");
}

try {
  const page = await context.newPage();
  for (const route of pages) await scan(page, route.path);
  await actions(page);
  const plain = await browser.newPage({baseURL,javaScriptEnabled:false,viewport:{width:375,height:800}});
  for (const route of pages) {
    await plain.goto(route.path);
    assert.ok(await plain.locator("h1").isVisible());
    assert.ok(await plain.locator(".email-row a").isVisible());
    assert.ok(await plain.locator("#nav").isVisible());
  }
} finally {
  await browser.close();
  server.httpServer.close();
  if (errors.length) console.error(errors.join("\n"));
}
assert.equal(errors.length, 0);
console.log("Browser smoke and accessibility checks passed.");
