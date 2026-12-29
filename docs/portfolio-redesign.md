# Jonny Porter portfolio

## Purpose

Lead with working examples of AI development, offer a useful experiment and a planning tool, and give prospective clients a relevant contact route. The previous build at `a82e2ea` had one page. This version has eleven independent public URLs. The canonical host is https://www.jonnyporter.com/ and the deployment is static.

## Editing the site

- `src/content.mjs` lists the routes, titles, descriptions, company links and case studies. Oovra makes the software products. Custom software inquiries go to Porter Solutions. Check current company guidance and product status before editing public claims. Keep examples fictional and omit client identities.
- `src/App.jsx` chooses the page and loads the QA, photography and calculator modules only where needed. `scripts/prerender.mjs` writes route HTML, JSON-LD, styles, social metadata, 404 and sitemap. Trailing slashes match the directories on Vercel. When adding a lazy page, include its CSS in the prerenderer for visitors without JavaScript.
- `src/lib/classifier.mjs` holds the fictional training examples. Corrections live in component state. The interactive example is a nearest-neighbor model with review thresholds, independent of the products shown.
- `src/lib/estimate.mjs` holds the time calculation and local brief download. The estimate counts ongoing review and maintenance, with setup time excluded.
- The inquiry link passes a preset topic, the referring site and page. A QA inquiry starts an email because the external form has no QA option. Keep the generic form fallback available. The photo booking route uses its own email address. No submission endpoint, outbound analytics, or client API key is needed on this site.
- The camera, QA console and five hidden bugs remain. The camera uses WebGL when available. Bug progress alone persists in local storage.
- See [art direction](art-direction.md) for the three illustrations. The product images show Hawk Aerie demo screens, Hypergravity fixture data and its shader, the Deckel icon and a Ruinsong gameplay capture. The headings and text around the images stay in HTML.

## Build and verify

Use Node 24 and npm. The static build requires no browser.

```sh
npm ci
npm run build
npm test
npm run test:browser
npm run preview
```

Use `npm run dev` while editing. Dev serves a client-rendered shell. Use the production build to inspect head tags and test navigation without JavaScript. The browser test uses a locally installed Chrome, starts a temporary preview on port 5627, checks seven widths and runs axe at two sizes. It blocks outbound browser requests, simulates clipboard writes and never submits a real inquiry. Automated checks supplement manual testing.

When changing a title or brand asset update `scripts/social.mjs`, run `npm run social` with Chrome installed and rebuild. Commit the compressed cards in `public/images/social/`, not a browser or build output.

## Release

Keep the feature branch separate from production until the owner approves a release. Check the hosted preview for the homepage, direct project links, images, the calculator download and the 404 status. Canonicals always point to production. After an approved launch, verify the production sitemap and submit it in the verified search property. Measure search clicks and qualified inquiries separately.
