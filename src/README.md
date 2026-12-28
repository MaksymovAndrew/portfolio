# How the app is built

The code that draws the page: what each part does and the rules it keeps. The content model is in [content/README.md](../content/README.md), the rules for every change in [AGENTS.md](../AGENTS.md).

## Content in the app

- Components know nothing about languages: a page calls `getContent(locale)` from `i18n/content` and passes the strings of one language down through props.
- `RichText` renders the markup of the rich fields, `toPlainText` strips it for meta tags and images.
- `validateContent` checks the content ([content/README.md](../content/README.md#checks)); the first `getContent` call of a build runs it, so broken content fails the build.

## Addresses and system pages

- The addresses are in [content/README.md](../content/README.md#languages-and-addresses). `proxy.ts` applies the pure `createLocaleRouting` from `i18n/routing`; links take their address from `localePath` in `i18n/paths`.
- The 404 and error views get their texts and a ready system `TopBar` from `useSystemMessages`: Next passes them no params. Both are a `SystemPage` (top bar at every width, one message, no left column); `error.tsx` hands `retry` to `ErrorView` and logs nothing.
- An address outside every language (`/wp-login.php`) gets `app/global-not-found.tsx` in the default language, drawn in the same `RootDocument` as the root layout; an error in that layout gets `app/global-error.tsx`, which draws in the browser with `fallbackMessages` (one language, no top bar) so the whole content never reaches the bundle.

## Theme

- `theme/theme.ts` holds both palettes; `buildThemeCss` turns them into CSS variables in the root layout. Components use `var(--token)` and the SCSS tokens of `styles/abstracts` (`$font-*`, `$dur-*`, `$delay-*`, `$ease-*`, `$z-*`, `$radius-*`, the breakpoint mixins); a colour let through by one of the theme's shares is `tint(accent, row)`, never a `color-mix()` by hand.
- The theme lives in `data-theme` on `<html>`: the inline pre-paint script sets it from storage, `themeStore` changes it later. A component shows a per-theme part through CSS (`:global(:root[data-theme="light"])`), never by reading the mode while rendering.
- The theme switch grows the new theme in a circle from the button through `runThemeTransition`, and applies at once without view transitions or under reduced motion.

## Page

- `app/[locale]/page.tsx` wraps `Hero` and the sections in `Shell`: the skip link, the background, the left column from 1024 pixels, the top bar below that width, `main` and the footer.
- The sections come from `site.sections` in `content/site.ts`, in that order, through `SECTIONS` in `components/sections/registry.ts`; its type demands a component for every id of `SECTION_IDS`.
- A section is a server component in `components/sections/<Name>/` with the signature `({ content }: { content: Content }) => ReactNode`. It picks its own slice of the content and wraps itself in `Section`, whose label is the section's `h2`; its id is its key in `SECTION_IDS` and the address `#<id>`. `Skills` is a band without a label and renders its own `section`.

## Components

Components are server components by default. The client islands are the theme and pause buttons, the language links, the section navigation, the menu sheet, the back-to-top button and the top bar's scroll line, the copy button, the image viewer and its dialog, the terminal and the clock, the scroll reveal and the pointer effects, and the 404 and error views. `"use client"` appears only at an island's boundary.

- A control that works only through its island (theme, menu, copy, pause) is hidden without the `js` class and keeps its place but stays invisible until hydrated (`useHydrated`, the `waits-for-hydration` mixin), so it never shows a click that does nothing. A control around content that must show without JavaScript (a viewer thumbnail) stays visible and is `disabled` until hydrated instead.
- An overlay is `Dialog` on the native `<dialog>`: `showModal()` brings Escape, the focus trap and the return of focus. The image viewer is a `ViewerRoot` with `ViewerTrigger` buttons inside it, so the section around them stays a server component and builds the viewer's labels with `toViewerLabels`; an image without a file in `public/` is drawn as a `Placeholder`.
- A link off the site is an `ExternalLink`: a new tab, and a hint for screen readers after the name. `RichText`, `TextLink` and the contact links draw their own look on top of it.

## Motion

- The blocks of the first screen rise into place with the `rise($step)` mixin (a module that uses it includes `rise-keyframes` once); delays come from `$delay-first` and `$delay-step`. Under reduced motion nothing moves: the skills marquee becomes a wrapped list.
- The footer's pause sets `data-motion="off"` on `<html>` through `motionStore`, and the pre-paint script restores it from storage. A component that moves by itself owns its paused look in its own module through `:global(:root[data-motion="off"])`: a drifting part keeps its place (`animation-play-state: paused`), a blinking one rests lit (`animation: none`). Paused dialogs open without their entry; the pause leaves pointer effects, scrolling and the rise of the first screen alone; `useMotionPaused` is true while paused or under reduced motion.
- Pointer effects (the light, the custom cursor, `data-magnetic` buttons, `data-tilt` cards) run only while `usePointerEffects` is true: a hovering fine pointer, no reduced motion, forced colours or increased contrast. `PointerEffects` then imports `PointerLayer`, the only place that imports `motion`, on the first move of the mouse; a touch device never downloads it, and the system cursor stays until the ring is there. The layers are fixed to the window and move only through `transform`; the cursor layer is a `popover="manual"` that `Dialog` raises again after every `showModal()` through `topLayer`. Springs and sizes live in `constants/motion`.
- Blocks out of view at load wait under `data-reveal` and rise once they scroll in (`Reveal`); without the `js` class or under reduced motion nothing waits.

## Navigation

- The language links are plain links from `localePath`, so they work without JavaScript; the current one carries `aria-current="page"`. Once hydrated, `localeHref` adds the section being read.
- The section being read comes from `activeSectionStore`, with observers and no scroll listener: the topmost section in a band just above the middle of the window, the last one once it is in full view (the end of the page). A chosen `SectionNav` link marks its section at once and holds it until the reader scrolls again (wheel, touch, a scrolling key, the scrollbar); a click with a modifier is left to the browser.
- `SectionNav` (left column and menu sheet) marks the section with `aria-current="location"`; the items come from `buildNavItems`, so a section without a `nav` label stays out. Below 1024 pixels the top bar sticks and `html` keeps `scroll-padding-top` for it; an open menu sheet closes once the window is wide enough for the left column.

## Metadata and previews

- Head tags come only from `utils/metadata`: `buildMetadata` in the layout's `generateMetadata`, `buildNotFoundMetadata` on the 404 page, which clears the canonical, the alternates and the previews. A child's `openGraph` replaces the parent's whole object, so no other segment writes one.
- Every absolute address resolves against `SITE_URL` from `config/site` (`NEXT_PUBLIC_SITE_URL`, an origin only, required by a production build); the page renders the structured data through `JsonLd`, which escapes `<`.
- The link preview is `app/social/[file]/route.tsx`: one `<locale>.png` per language drawn at build time by `next/og` from `SocialCard` (inline styles, flexbox, the static fonts of `theme/fonts/`); the renderer knows no `color-mix()`, so a tint goes through `withAlpha`. Metadata and JSON-LD point at it through `socialImagePath`, with the version in the address.

## Security headers

The security headers live in `next.config.ts`, the same on every response of a build; [README.md](../README.md#security) lists them. Something blocked by the content security policy gets its one directive widened, with the reason in that section; `e2e/security.spec.ts` holds the exact values.
