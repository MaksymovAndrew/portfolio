# AGENTS.md

Instructions for AI coding agents and human contributors working in this repository. It holds the rules; the reference detail lives next to the code it describes:

| Topic                                                                       | Where                                  |
| --------------------------------------------------------------------------- | -------------------------------------- |
| Content: languages, markup, validation, adding a section, language or field | [content/README.md](content/README.md) |
| App: page, sections, islands, theme, motion, overlays, metadata, previews   | [src/README.md](src/README.md)         |
| Branches, commits, pull requests, releases, CI, dependencies                | [CONTRIBUTING.md](CONTRIBUTING.md)     |
| Browser tests: what they cover, helpers, browsers on Windows                | [e2e/README.md](e2e/README.md)         |
| Production: the image, the deploy, rollback, the server's proxy             | [deploy/README.md](deploy/README.md)   |
| Accessibility: what is supported and how it is tested                       | [ACCESSIBILITY.md](ACCESSIBILITY.md)   |

Read the section for the area you are about to touch before writing code.

## What this is

The personal portfolio site of Andrii Maksymov: one page in three languages, generated ahead of time. Everything personal lives in three folders; everything else is the code that draws it.

Next.js 16 (App Router, static generation per language, standalone output), React 19, TypeScript 6 strict, SCSS Modules, Node.js 24, npm. Checks: ESLint, Stylelint, Prettier, Jest, Playwright with axe, Lighthouse.

## The one rule

| Task                                                 | Touch only |
| ---------------------------------------------------- | ---------- |
| Change words, facts, links, languages, section order | `content/` |
| Change colours, fonts, radii                         | `theme/`   |
| Replace the CV or images                             | `public/`  |
| Change behaviour or layout                           | `src/`     |

`src/` holds no personal data, no raw colours and no user-facing text. If a task needs a literal name, colour or sentence inside `src/`, the task belongs in `content/` or `theme/` instead. Only `src/i18n/` and `src/guards/` import `content/`; only `src/app/`, `src/components/social/` and `src/guards/` import `theme/`. The lint rules and a guard test hold both lines.

## Where code lives

| What                                  | Where                                                                                                     |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| A section of the page                 | `src/components/sections/<Name>/`, listed in `SECTIONS` of `components/sections/registry.ts`              |
| A reusable component                  | `src/components/<domain>/<Name>/` - `Name.tsx`, `Name.module.scss`, `index.ts`, `__tests__/`              |
| An icon                               | `src/components/icons/<Name>/`, one folder per icon                                                       |
| State, effects, media queries         | `src/hooks/use<Thing>.ts`                                                                                 |
| Pure functions and the stores         | `src/utils/`                                                                                              |
| Constants (storage keys, motion, ...) | `src/constants/`                                                                                          |
| Content types                         | `src/types/content.ts`; the folding, validation and routing in `src/i18n/`                                |
| Head tags                             | `src/utils/metadata` only                                                                                 |
| Styles                                | a co-located `.module.scss` starting with `@use "styles/abstracts" as *;`; tokens and mixins in `styles/` |

Imports use the bare aliases of `tsconfig.json` (`components/`, `utils/`, `content/`, ...), never `../`. A component is markup: logic goes to a hook or a util, each with its own test. A component is a server component unless it is a client island ([src/README.md](src/README.md#components)).

## Commands

| Command              | Purpose                                                    |
| -------------------- | ---------------------------------------------------------- |
| `npm run dev`        | Development server                                         |
| `npm run build`      | Production build; every page is generated statically       |
| `npm start`          | Serve the production build with the server that ships      |
| `npm run typecheck`  | Type check                                                 |
| `npm run bump`       | Set the release version in `package.json` and the lockfile |
| `npm run verify`     | Every check below, then the production build               |
| `npm run test:e2e`   | Browser tests on the production build (Playwright, axe)    |
| `npm run lighthouse` | Lighthouse thresholds on the last production build         |

`verify` runs, in order: `format:check`, `lint`, `lint:sonarjs`, `stylelint`, `typecheck`, `test:coverage`, `build`. Each is its own script; `format`, `lint:fix` and `stylelint:fix` repair what can be repaired automatically.

## Tests

- A test pins behaviour, never a coverage number. Mock only what is strictly necessary.
- Jest with React Testing Library; a test lives in `__tests__/<Unit>.test.ts(x)` next to its subject and is named `it("should ...")`. `act` instead of `waitFor`; an async server component is tested as `render(await Page(props))`; a route handler test starts with `/** @jest-environment node */`.
- Tests never hard-code the languages: take `LOCALES` and `DEFAULT_LOCALE` from `i18n/locales`.
- Components are rendered with the fictional person of `src/test/fixtures/content`: `content` is folded, `contentSource` is the same person before folding; never with the real content.
- Browser tests follow [e2e/README.md](e2e/README.md).

## Rules that hold everywhere

- **No casts or escapes.** No `as any`, `as unknown as`, `@ts-ignore`, `eslint-disable` or empty `catch`; if a type resists, fix the type it comes from.
- **A condition with three or more parts becomes a named constant** (a lint rule).
- **Comments are a last resort**: one short line, only where the code is genuinely confusing.
- **No raw values in styles.** Colours come from `var(--token)`; z-indexes, radii, font families, durations, delays and easings from the SCSS tokens; a width or height media query goes through the breakpoint mixins. Stylelint rejects the rest.
- **Rich text only through `RichText`.** Markup is allowed only in the fields of `src/i18n/fields.ts`; never `dangerouslySetInnerHTML`.
- **Addresses only from `localePath`** in `i18n/paths`, never a hand-written `/${locale}`.
- **Storage only through `utils/storage`**: a blocked storage keeps the feature working for the visit.
- **The name is the only `h1`.** It exists twice, in the left column and in the hero, and CSS displays exactly one at every width.
- Read the relevant code before writing, and match the surrounding style.

## Done means

A change is done only when `npm run verify`, `npm run test:e2e` and `npm run lighthouse` are green: run them for real and report failures with their output. Branches, commit titles, pull requests and releases follow [CONTRIBUTING.md](CONTRIBUTING.md).

## Keeping the docs true

The docs are this file, [README.md](README.md), [CONTRIBUTING.md](CONTRIBUTING.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [SECURITY.md](SECURITY.md), [CHANGELOG.md](CHANGELOG.md) and the READMEs in `content/`, `src/`, `e2e/` and `deploy/`. A change that makes any statement in them wrong or incomplete updates it in the same commit - only the docs the change touches, and a visible change gets its changelog bullet ([CONTRIBUTING.md](CONTRIBUTING.md#changelog)).

**A doc is edited, not appended to.** A fact that stopped being true is deleted, not followed by a correction. A fact already written elsewhere is linked, not repeated: each one has a single home, the doc of the code it describes. History belongs in CHANGELOG.md; nothing else keeps it. A brand-new doc is warranted only when a subject has no home at all, and it is linked from the doc that should have covered it.
