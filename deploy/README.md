# Deployment

The site ships as a container image. The `Dockerfile` builds the pages with the public address baked in, then copies the standalone server into a small Node.js image that runs as the unprivileged user `node` on port 8080 and answers `ok` at `/health`:

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t portfolio .
docker run --rm -p 8080:8080 portfolio
```

A new address needs a new image: it is written into every page at build time. Every pull request builds the image, starts it without root and with every capability dropped, and checks that the health address, the page and its security headers answer.

## Release and rollback

A release is a tag. Pushing `vX.Y.Z` - equal to the version in `package.json` - starts [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml): it builds the image for ARM, publishes it to the GitHub Container Registry, and asks the server over SSH to roll it out. On the server, `deploy.sh` pulls the image, starts it with `docker-compose.yml`, waits until it is healthy, checks the site through the proxy (`Caddyfile`), and restores the previous release if any step fails; a failed first deploy has nothing to restore and leaves the server as it was. A successful tag also publishes a GitHub Release with the notes of that version from `CHANGELOG.md`.

Running the workflow by hand with an older tag rolls back to it: an image already published under a tag is deployed as it is, never rebuilt, so a rollback brings back exactly what ran before.

## Request log

The proxy keeps a request log for visit counts: each client address is cut to its /24 network (/48 for IPv6) before it is written, the forwarding headers that can carry a full address are dropped, and the log rolls at 10 MiB and keeps ten old files, none older than 90 days. The site itself runs no analytics script and sets no cookies.

## Setup

The workflow does nothing until the repository variable `SITE_DOMAIN` is set; it also needs the `production` environment with the secrets `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY` and `SSH_KNOWN_HOSTS`. The `portfolio` package stays private: the server pulls it with its own one-time `docker login ghcr.io`, a token limited to `read:packages`.

Without a container, the site runs on any Node.js 24 host as `npm run build` and `npm start`, or on a platform that builds Next.js itself, such as Vercel.
