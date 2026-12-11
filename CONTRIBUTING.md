# Contributing

How a change gets from a branch to production: branches, commits, pull requests, releases and the checks that guard them. [AGENTS.md](AGENTS.md) holds the rules for the code; this file is the detail of the process.

## Branches and commits

- Every change goes through its own branch named `<type>/<topic>` (`fix/menu-focus`, `docs/readme`) and a squash-merged pull request; nothing is committed straight to `main`, and a direct push to `main` is refused by the `pre-push` hook.
- Commit titles follow [Conventional Commits](https://www.conventionalcommits.org/) with a lower-case subject and a header of at most 72 characters; `commitlint` checks it in the `commit-msg` hook.
- The pull request title becomes the commit title on `main`, so it follows the same rules; CI checks it, and renaming a pull request runs the check again.
- Commit messages and pull request texts describe the change and nothing else - no trailers.

Git hooks are installed by `npm install`. A commit fixes and formats the staged files (`lint-staged`) and runs the type check.

### Pull request text

```
<commit title>

Added:
- <capability, in plain language>

Changed:
- <...>

Fixed:
- <...>
```

One bullet per change, written for a visitor of the site or a reader of the repository, not about the code. Empty sections are omitted; no "checks" line.

## Changelog

[CHANGELOG.md](CHANGELOG.md) follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Every visible change adds a bullet under `## [Unreleased]`, written from the reader's side; a release moves them under its dated `## [X.Y.Z] - YYYY-MM-DD` heading and leaves `## [Unreleased]` empty.

## Releases

- A release goes through a `chore/release-X.Y.Z` branch and the commit `chore(release): X.Y.Z`. There the commit hook takes the version from the branch name and sets it in `package.json` and the lockfile; `npm run bump` does the same by hand (`npm run bump -- 1.2.3` on any other branch). Never edit the version by hand or use `npm version`.
- A release is a `vX.Y.Z` tag equal to the version in `package.json` ([deploy/README.md](deploy/README.md#release-and-rollback)). Only the maintainer creates tags.

## Checks

[AGENTS.md](AGENTS.md#done-means) says when a change is done; this is what each check holds.

| Command                 | What it checks                                                                                                                |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `npm run format:check`  | Formatting (Prettier); `npm run format` fixes it                                                                              |
| `npm run lint`          | ESLint: types, imports, accessibility, the layer rules                                                                        |
| `npm run lint:sonarjs`  | Code smells and cognitive complexity                                                                                          |
| `npm run stylelint`     | Styles: no raw colours; radii, layers, fonts and timings come from the tokens; width queries go through the breakpoint mixins |
| `npm run typecheck`     | Types of the app, the unit and browser tests and the TypeScript configs                                                       |
| `npm run test:coverage` | Unit tests (Jest, React Testing Library) with an 80% coverage threshold                                                       |

`npm run verify` runs all of them, then the production build. Two more checks run on the production build, in real browsers: `npm run test:e2e` ([e2e/README.md](e2e/README.md)) and `npm run lighthouse` - Lighthouse with mobile emulation on every language of the last `npm run build`; the median of three runs must meet the thresholds in `lighthouse.config.mjs`, and the HTML reports land in `lighthouse-report/`.

### CI

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every pull request and every push to `main`: the pull request title, formatting, each quality script, the build, the browser tests, Lighthouse and the `image` job, which builds the container image, starts it without root and probes it ([deploy/README.md](deploy/README.md)). Every job has a time limit, and a newer push cancels a pull request's older run. One check, `ci-success`, sums them up and is the required status check of `main`.

Every third-party action is pinned to a full commit SHA with its version in a trailing comment; Dependabot moves both together, so a SHA is never replaced with a bare tag.

## Dependencies

- Dependabot proposes updates once a week ([`.github/dependabot.yml`](.github/dependabot.yml)): minor and patch npm updates arrive as one pull request, each workflow action, the base image digest and each major version on their own. Short group names keep most titles within the 72 characters; a longer one is renamed on GitHub.
- Some majors are held back on purpose - the `ignore` block of `dependabot.yml` says why for each. Re-check the upstream blocker before assuming one is still stuck.
- The runtime dependencies are `next`, `react`, `react-dom`, `server-only` and `motion`; anything else at runtime needs a reason in the pull request.
- The `overrides` of `package.json` pin development-only packages that the tools still ask for in versions with known advisories: `glob` under Jest, `minimatch` under Jest and the lint plugins, `handlebars` under `eslint-plugin-boundaries`, and `argparse` 2 under `js-yaml` 3, which drops `sprintf-js`. The `glob` and `minimatch` pins cover exactly the affected range and point at its first fixed release. Check at every dependency release with `npm ls <package>` whether the tools have caught up, and drop an override once nothing asks for an affected version.
- The lockfile is committed and CI installs with `npm ci`.
