# Browser tests

`npm run test:e2e` runs Playwright against the production build: it builds the site and serves it on port 3100 (outside CI, a server already running there is reused) with its own `NEXT_PUBLIC_SITE_URL`. The projects are in `playwright.config.ts`: `chromium`, `nojs` (Chromium without JavaScript), `webkit` and `firefox`.

## What they cover

- Every language answers in Chromium, WebKit and Firefox.
- Nothing scrolls sideways from 320 to 1440 pixels, and axe finds no WCAG 2.2 AA violation, in both themes, on the home and the 404 page.
- The top bar gives way to the left column at 1024 pixels, with exactly one main heading on screen; the skip link leads to the content.
- The first screen's entry animation ends with every block in place; under reduced motion every skill shows once and nothing moves.
- The pause button stops what moves by itself, at every width, and the choice holds across a reload before any script bundle runs; a stored theme applies before any script bundle runs.
- The page reads and its language links work without JavaScript.
- The server's HTML of every language carries its canonical address, the same set of language alternates, the preview tags and the structured data; every preview card answers as a 1200x630 PNG under 300 KB; the sitemap, robots rules and manifest answer.
- Every kind of response carries the security headers with their exact values (`security.spec.ts`).
- No page logs an error.

## Writing a spec

- A spec imports `test` and `expect` from `support/test`: a console error or an uncaught exception fails the test.
- It iterates `LOCALES`, `WIDTHS` and `THEMES` from `support/site` instead of naming them; `storeTheme` from `support/test` stores a theme choice before the page opens, and `settle` waits for the work that ends after `load` - hydration, fonts, the entry animations - before a check of the final page.
- `expectAccessible` from `support/axe` runs the WCAG 2.2 AA rules; `support/controls` and `support/nav` find the shared controls.

## Browsers

Install the browsers once with `npx playwright install chromium webkit firefox`. On Windows with Smart App Control turned on, the unsigned WebKit build cannot start; run `npm run test:e2e -- --project=chromium --project=nojs` there - CI runs every browser, with the browsers cached between runs by `.github/actions/playwright`.
