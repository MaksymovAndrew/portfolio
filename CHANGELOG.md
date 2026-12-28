# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.5] - 2026-12-28

### Changed

- Next.js 16.5.3 with the December security fixes, and newer development and build tools.

### Fixed

- A production build made on Windows serves its images optimized.

## [1.1.4] - 2026-12-11

### Changed

- Next.js 16.5.0 and newer development and build tools, with no known advisory left in the dependency tree.
- The contributor docs are split by subject: `AGENTS.md` keeps the rules, the process moved to `CONTRIBUTING.md`, and the content model, the app, the browser tests and the deployment each have a README next to their code.

## [1.1.3] - 2026-11-25

### Changed

- Motion 14.14.0, Stylelint 18 and newer development and deploy tools, with no known advisory left in the dependency tree.

## [1.1.2] - 2026-11-17

### Changed

- Next.js 16.4.6 with the November security fixes, Motion 14.12.0 and newer development and deploy tools.

### Fixed

- The server's request log drops the forwarding headers a visitor's proxy may add, so no full client address reaches it.

## [1.1.1] - 2026-10-26

### Added

- The server keeps a request log for visit counts, with each client address cut to its network before it is written; the site still runs no analytics script.

### Changed

- Next.js 16.4.2, Motion 14.5.0, an updated Node.js 24 image and newer development tools.

## [1.1.0] - 2026-10-23

### Added

- Addresses outside every language, such as the files bots probe for, get the site's own 404 page instead of the framework's.
- An error in the page frame shows the site's own error page.
- The production image reports its own health to Docker.

### Changed

- The terminal and the error pages draw their check, cross and prompt marks as icons, the same on every system.
- The pause in the footer applies in every open tab of the site, as the theme already did.
- Shared building blocks for stores, images, dialogs, styles, browser tests and scripts; the page looks and behaves as before.
- The deploy notes say the server pulls the private image with its own registry login.

### Fixed

- The featured project credits Milana for key decisions and design help, and links her LinkedIn profile.
- Each language in the About section stays on one line with its level.
- With a classic scrollbar, the strip it leaves while the image viewer is open darkens with the rest of the page.
- Image thumbnails show without JavaScript and become buttons once the viewer works, instead of ignoring clicks while the page loads.

## [1.0.0] - 2026-10-19

### Changed

- Version 1.0.0: the first stable release, checked on the live site.
- The CV links the portfolio site.

## [0.9.0] - 2026-10-19

### Added

- Statically generated pages for English, Polish and Ukrainian.
- A command that sets the release version from the release branch name.
- One command, `npm run verify`, that runs formatting, linting, style checks, type checks, unit tests and the production build.
- Lint rules that keep text, colours and personal data out of the framework code.
- Git hooks: staged files are fixed on commit, commit messages follow Conventional Commits, direct pushes to `main` are refused.
- Every pull request runs formatting, linting, style checks, type checks, unit tests and the production build, and its title is checked against Conventional Commits.
- Weekly grouped dependency updates for npm packages and workflow actions.
- Browser tests on the production build in Chromium, WebKit and Firefox.
- An automatic accessibility check (WCAG 2.2 AA rules) for every language.
- A layout check: no horizontal scroll from 320 to 1440 pixels, for every language.
- A check that the page stays readable with JavaScript turned off.
- Lighthouse on every pull request, with thresholds for accessibility, best practices, SEO, layout shift and the size of scripts, fonts and the whole page.
- All site texts in English, Polish and Ukrainian, kept side by side in `content/`; a missing translation fails the type check.
- Bold, accent and links inside texts through a small safe markup, without raw HTML.
- Automatic checks for empty texts, broken markup and links, missing files and malformed dates; broken content stops the build.
- A check that keeps the owner's name, email and profile links out of the framework code.
- English at the root address, Polish at `/pl`, Ukrainian at `/uk`; `/en` redirects to the root, so every page has one address.
- Unknown addresses answer 404 with a page in the language of the address, readable without JavaScript.
- Dark and light themes; the choice is remembered and applied before the first paint.
- One file with both palettes: every colour on the site comes from it.
- Three self-hosted fonts, trimmed to the weights the page uses and the letters of English, Polish and Ukrainian: one small preloaded file each, the same on every language.
- A site icon generated from the initials and the accent colour.
- An automatic contrast check: every text colour passes WCAG AA in both themes.
- Two-column layout from 1024 pixels with a sticky left column; a top bar on tablets and phones.
- Language links that work without JavaScript.
- A skip-to-content link, a footer with the version, and a background glow.
- The sections are listed in `content/site.ts`: reorder or remove them there.
- First screen: role, name, tagline, short summary, three status chips and two buttons.
- Two rows of skills moving towards each other, pausing under the pointer.
- With reduced motion the skills are shown as a static wrapped list.
- About section with highlighted key phrases and the spoken languages.
- Experience section: role, period, company, summary, responsibilities and technologies.
- Achievements shown as a diff file with six shipped results.
- Featured project card: description, screenshots, the story of the project, key facts, technologies and links.
- Three screenshots of the featured project, with a caption and a description in every language.
- Three Anthropic certificates with their images, completion months and verification links.
- The CV as a PDF download in the left column, the top bar and the contact section.
- Image viewer: opens from a thumbnail, arrows and keyboard arrows switch images, Escape closes it.
- Placeholders where an image is not available yet.
- Certifications list; each certificate opens in the viewer with its credential ID and links to its verification page.
- Education section.
- Contact section with the email address, a one-click copy button and links to GitHub, LinkedIn and Telegram.
- The copy is announced to screen readers; without clipboard access the address is selected instead.
- The left column lists the sections and highlights the one being read.
- On phones and tablets: a sticky top bar, a bottom menu with all sections and a back-to-top button.
- Changing the language keeps the section you were reading, with a short fade where the browser supports it.
- A small terminal at the bottom of the left column types commands, and a status line shows the local time; the status line is in the bottom menu too.
- A "pause animations" button in the footer freezes everything that moves by itself and remembers the choice; with reduced motion it is not shown, as nothing moves.
- With a mouse: a soft light and a custom cursor follow the pointer, the main buttons pull towards it and the project card tilts; touch devices do not load this code, and reduced motion or high-contrast settings turn it off.
- Blocks rise into place as they scroll into view.
- The theme changes with a circle growing from the button.
- Selected text and the scrollbar take the colours of the theme.
- `npm start` and `npm run dev` open on phones and other devices on the same network too; `npm start` prints the address to open.
- Every language has its own title, description, canonical address and links to the other languages, including a default for readers of none of them.
- Link previews on social networks and messengers get the title, description, address and language of the page.
- Structured data describes the person: role, city, profile links, languages, education and certificates.
- A sitemap with every language, robots rules that point to it, and a web manifest with app icons.
- The production build requires the public site address in `NEXT_PUBLIC_SITE_URL` and stops with a clear error without it.
- A wide preview card for shared links in the language of the page, generated at build time: role, name, tagline, status chips and initials; its address carries the version, so platforms fetch it again after a release.
- Security headers on every response: a content security policy that keeps scripts, styles, images, fonts and connections on the site itself, HSTS, no MIME sniffing, no framing, a strict referrer policy and a closed permissions policy.
- A security policy with a private way to report problems.
- 404 and error pages in the site's own look, in every language: the top bar, the message, a terminal line and the way back; the error page offers to try again.
- A production container image: a small Node.js runtime on a pinned base, run as an unprivileged user.
- Every pull request builds the image for ARM, starts it with the production restrictions and checks that it answers.
- Deployment by tag: the image is built for ARM, published, rolled out, health-checked through the proxy and, from the second release on, rolled back automatically on failure; running it again with an older tag redeploys that published image unchanged.
- A GitHub Release with the notes of its version from this file is published for every release tag.
- The `www` address redirects permanently to the site's main address.
- An accessibility statement: what the site supports, how it is tested, its known limits and how to report a problem.
- Screenshots of the first screen in both themes, drawn from the production build by `npm run screenshots`.

### Changed

- The README presents the site: screenshots, what is inside, quick start, how it is built and checked, deployment, security and accessibility.

### Fixed

- Editors type-check the tests, the browser tests and the TypeScript configs with the project's settings instead of reporting false errors.
- The left column and the menu mark the section a link was chosen for, even a short one or one at the very end of the page; the last section is marked once the page is scrolled to its end.
- A click on a menu item with Ctrl, Cmd or Shift opens it elsewhere and leaves the menu as it is; an open menu closes when the window grows wide enough for the left column.
- An old file address under a language prefix, such as `/pl/old.pdf`, answers with the 404 page in that language.
- The theme, menu, copy and pause buttons appear only once they work, instead of ignoring clicks while the page is still loading.
- On iPhone the top bar covers the area under the clock and no longer shakes while the page scrolls.
- The top bar stands still while the page opens instead of sliding into place.
- The label of a missing image wraps between its words in a small box instead of leaving a bracket on a line of its own.
