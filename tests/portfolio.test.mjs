import { test } from "node:test";
import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { origin, pages, pageFor, missing, businessEmail, photoEmail } from "../src/content.mjs";
import { labels, examples, train } from "../src/lib/classifier.mjs";
import { estimate, duration, example, brief } from "../src/lib/estimate.mjs";

test("Unseen support messages and cases that need a human", () => {
  const predict = train();
  for (const [text, expected] of [
    ["Our card was charged twice this month. Can you help?", "Billing"],
    ["I can't log in", "Access"],
    ["The app crashes when I try to save a file.", "Bugs"],
    ["Please add an option for dark mode.", "Requests"],
  ]) {
    const result = predict(text);
    assert.equal(result.ranked[0].label, expected);
    assert.equal(result.review, false);
  }
  for (const text of ["", "??", "The spinning beachball appeared again.", "The refund and the password"]) {
    assert.ok(predict(text).review);
  }
  assert.ok(labels.every(label => examples.some(row => row.label === label)));
});

test("Corrections generalize, can be revised and remain isolated to the model", () => {
  const text = "The spinning beachball appeared again.";
  const first = train([{text,label:"Bugs"}]);
  assert.equal(first("Another spinning beachball").ranked[0].label,"Bugs");
  assert.equal(first("Another spinning beachball").review,false);
  const changed = train([{text,label:"Bugs"},{text,label:"Requests"}]);
  assert.equal(changed(text).ranked[0].label,"Requests");
  assert.equal(changed(text).review,false);
  assert.ok(train()(text).review);
  assert.equal(first("   ").canTeach,false);
  assert.ok(first(text).ranked.every(row => row.score >= 0 && row.score <= 1));
});

test("Weekly review time and upkeep are included, even when they erase the savings", () => {
  const result = estimate(example);
  assert.deepEqual(result, {before:360, after:150, weekly:210, monthly:910});
  assert.equal(duration(result.monthly),"15 hr 10 min");
  assert.match(brief(example,result),/15 hr 10 min/);
  assert.equal(estimate({...example,after:"12"}).weekly,-30);
  assert.equal(estimate({...example,after:"12",upkeep:"0"}).weekly,0);
  assert.equal(duration(0),"0 min");
  for(const tasks of ["", "-1", "0.1", "hello", "100001"]) assert.equal(estimate({...example,tasks}),null);
});

test("Every public route is crawlable, canonical, interlinked and has a valid preview", async () => {
  const sitemap = await readFile("dist/sitemap.xml","utf8");
  const robots = await readFile("dist/robots.txt","utf8");
  assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
  const titles = new Set();
  const descriptions = new Set();
  const linked = new Set();
  const html = new Map();
  for(const page of pages) {
    html.set(page.path, await readFile("dist" + page.path + "index.html", "utf8"));
  }
  for (const page of pages) {
    const route = page.path;
    assert.equal(pageFor(route),page);
    assert.equal(pageFor(route + "index.html"),page);
    assert.equal(pageFor(route.slice(0,-1)),page);
    const canonical = origin + route;
    const body = html.get(route);
    assert.ok(sitemap.includes("<loc>"+canonical+"</loc>"));
    assert.ok(body.includes(`rel="canonical" href="${canonical}"`));
    assert.ok(body.includes(`property="og:url" content="${canonical}"`));
    assert.equal(body.match(/<h1[ >]/g)?.length,1);
    assert.ok(body.includes('id="contact"'));
    assert.ok(body.includes("mailto:" + (page.kind === "photography" ? photoEmail : businessEmail)));
    const graph = JSON.parse(body.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
    const item = graph.at(-1);
    assert.equal(item.url,canonical);
    assert.equal(item.name,page.title);
    assert.equal(item.description,page.description);
    titles.add(page.title);
    descriptions.add(page.description);
    const meta = await sharp("dist" + new URL(item.image).pathname).metadata();
    assert.deepEqual([meta.width,meta.height,meta.format], [1200,630,"jpeg"]);
    for (const [,value] of body.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      if (!/^[#/]/.test(value)) continue;
      const { pathname, hash } = new URL(value, canonical);
      assert.ok(html.has(pathname),`${route} -> ${value}`);
      linked.add(pathname);
      if (hash) assert.ok(html.get(pathname).includes(`id="${hash.slice(1)}"`),`${route} -> ${value}`);
    }
  }
  for (const set of [linked, titles, descriptions]) assert.equal(set.size,pages.length);
  assert.equal(sitemap.match(/<loc>/g).length,pages.length);
  assert.equal(pageFor("/unknown"),missing);
  assert.match(await readFile("dist/404.html","utf8"),/noindex/);
});
