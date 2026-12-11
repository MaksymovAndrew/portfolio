# Portfolio

[![CI](https://github.com/MaksymovAndrew/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/MaksymovAndrew/portfolio/actions/workflows/ci.yml) [![Licence: MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)

The personal site of Andrii Maksymov, frontend developer: one page in English, Polish and Ukrainian, generated ahead of time with Next.js.

<picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/screenshots/light.png">
    <img src="docs/screenshots/dark.png" alt="The first screen of the site: the language and theme controls, the role, the name, the tagline and the section links on the left; a short summary, status chips, two buttons and two rows of skills on the right" width="1440">
</picture>

Live at <https://andrii-maksymov.tech>.

## What is inside

- **Static pages.** Every language is a page built ahead of time and served as a file; the icons and the link previews are drawn at build time too. At request time the server only picks the language page for the address.
- **Three languages, one address each.** English at `/`, Polish at `/pl`, Ukrainian at `/uk`, each with its own title, description, canonical address, language alternates, structured data and link preview.
- **Two themes.** Dark and light, remembered and applied before the first paint, switched with a circle growing from the button.
- **Accessibility.** WCAG 2.2 AA in both themes: keyboard, visible focus, checked contrast, reduced motion, a pause for everything that moves by itself, and a page that reads without JavaScript. See [ACCESSIBILITY.md](ACCESSIBILITY.md).
- **Motion that stays out of the way.** An entry animation, scroll reveals and, with a mouse only, a soft light, a custom cursor and magnetic buttons; touch devices never download that code.
- **Checks on every change.** Linting, type checks, unit tests, browser tests with axe in Chromium and a smoke run in WebKit and Firefox, and Lighthouse budgets on every pull request.
- **Tag-driven deployment.** A container image built for ARM, rolled out by a release tag, health-checked through the proxy and rolled back to the previous release on failure.

## Stack

- Next.js 16 (App Router, static generation, standalone output)
- React 19, TypeScript 6 in strict mode
- SCSS Modules
- Node.js 24, npm
- Jest with React Testing Library, Playwright with axe, Lighthouse

## Quick start

Requires Node.js 24 or newer (see `.nvmrc`).

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open <http://localhost:3000>.

`NEXT_PUBLIC_SITE_URL` is the public origin of the site, such as `https://example.com`: no path, since every page address starts at the root. The canonical address, the language alternates, the sitemap and the structured data are built from it, so a production build without it stops with an error naming the variable. The copy of `.env.example` sets it to `http://localhost:3000` for local builds; the real address goes in at the deploy build. `npm run test:e2e` sets its own.

## Commands

| Command               | What it does                                                |
| --------------------- | ----------------------------------------------------------- |
| `npm run dev`         | Development server with hot reload                          |
| `npm run build`       | Production build: every page is generated ahead of time     |
| `npm start`           | Serves the production build with the same server that ships |
| `npm run verify`      | Every check of the next section, then the production build  |
| `npm run test:e2e`    | Browser tests on the production build                       |
| `npm run lighthouse`  | Lighthouse thresholds on the last production build          |
| `npm run screenshots` | Draws the screenshots above from the last production build  |
| `npm run bump`        | Sets the release version in `package.json` and the lockfile |

`npm start` needs a build first and listens on port 3000 of every interface: `localhost` on this machine, and the printed address on a phone connected to the same network (Windows asks once whether Node.js may accept connections: allow private networks). Set `PORT` or `SERVE_HOST` to change that. `npm run dev` opens on a phone the same way, at the `Network` address it prints. Use a host name or `0.0.0.0`, never a loopback address such as `127.0.0.1` or `::1`: Next calls those `localhost` inside the proxy, and its rewrites stop finding the server.

Releases, commits and pull requests: [CONTRIBUTING.md](CONTRIBUTING.md).

## Quality checks

`npm run verify` runs formatting, ESLint, the SonarJS rules, Stylelint, the type check and the unit tests with an 80% coverage threshold, then the production build. `npm run test:e2e` runs the browser tests on the production build ([e2e/README.md](e2e/README.md)), `npm run lighthouse` the Lighthouse budgets. All of them run on GitHub Actions for every pull request; what each check holds and how CI and Dependabot work: [CONTRIBUTING.md](CONTRIBUTING.md#checks).

## How it is built

### Layers

| Folder     | Holds                                                      |
| ---------- | ---------------------------------------------------------- |
| `content/` | Every word, fact and link, with all languages side by side |
| `theme/`   | Both palettes and the fonts                                |
| `public/`  | The CV and images                                          |
| `src/`     | Behaviour and layout                                       |

`src/` holds no personal data, no raw colours and no user-facing text: a component receives the strings of one language through its props, and a page asks for them with `getContent(locale)`. Only `src/i18n/` and `src/guards/` read `content/`; the lint rules and a test hold that line.

### Components

Components are server components by default, so the page arrives as HTML; a client component appears only where the browser has work to do. The theme, the pause and the section being read live on `<html>` (`data-theme`, `data-motion`) and in small stores rather than in a context provider; an inline script restores the stored theme and pause before the first paint. The architecture in detail: [src/README.md](src/README.md).

### Content and languages

Every word on the site lives in `content/`, one file per part of the page, with all languages side by side; a text missing in one of them fails the type check, and the build names every broken field. English is at `/`, Polish at `/pl`, Ukrainian at `/uk`: the address alone decides, and the site sets no cookies. How content, markup and addresses work, and how to add a section, a language or a field: [content/README.md](content/README.md).

### Look

`theme/theme.ts` holds both palettes; the root layout turns them into CSS variables, so every colour on the page comes from there, and a test checks that every text colour reaches 4.5:1 on its backgrounds in both themes. `theme/fonts.ts` loads the three fonts from `theme/fonts/web/` through `next/font/local`, served by the site itself and preloaded: one file per font, with only the weights the styles use and the letters of every language. `node scripts/web-fonts.mjs <directory>` builds them again from a directory holding the three variable `[wght].ttf` sources of [Google Fonts](https://github.com/google/fonts) (Python with `fonttools` and `brotli`; `PYTHON` picks the interpreter, `py` on Windows and `python3` elsewhere); a new language adds its letters there, a new weight widens its font's range. `theme/fonts/` also holds static copies for the images drawn at build time: the site icon and one link preview per language at `/social/<language>.png`.

## Security

Every response carries these headers, set in `next.config.ts`:

| Header                       | Value                                                                                                                                               |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Content-Security-Policy`    | scripts, styles, images, fonts, connections and the manifest only from the site itself; no plugins, no framing, forms and `<base>` only to the site |
| `Strict-Transport-Security`  | one year, subdomains included; no preload, which would bind the whole domain to HTTPS for good                                                      |
| `X-Content-Type-Options`     | `nosniff`                                                                                                                                           |
| `X-Frame-Options`            | `DENY`                                                                                                                                              |
| `Referrer-Policy`            | `strict-origin-when-cross-origin`                                                                                                                   |
| `Permissions-Policy`         | camera, microphone, location and payment turned off                                                                                                 |
| `Cross-Origin-Opener-Policy` | `same-origin`                                                                                                                                       |

The policy allows inline scripts and styles. The pages are generated ahead of time, and Next.js puts its bootstrap data and the pre-paint theme script inline; a nonce would have to change on every request, which would make every page render on demand instead of being served as a file. The development server also gets `'unsafe-eval'` and `ws:` for its live reload. `npm run test:e2e` checks the exact values and fails on any policy violation in the console.

The Node server sends these headers with every file, the build's scripts and `public/` included. A proxy or CDN that serves those files itself must send the same headers.

To report a vulnerability, see [SECURITY.md](SECURITY.md).

## Deployment

The site ships as a container image built for ARM and rolled out by a `vX.Y.Z` tag, health-checked through the proxy and rolled back to the previous release on failure. The image, the deploy, rollback and the request log: [deploy/README.md](deploy/README.md).

## Accessibility

The site targets WCAG 2.2 AA. What it supports, how it is tested, its known limits and how to report a problem: [ACCESSIBILITY.md](ACCESSIBILITY.md).

## Licence

The code is released under the [MIT licence](LICENSE). The personal content in `content/` and `public/` - the texts, the images and the CV - is not part of that grant and may not be reused.
