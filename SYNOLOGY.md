# Synology Deployment

This guide describes how to run `kankalanet` from Synology Container Manager using a Project.

## Image

```text
ghcr.io/kankala/kankalanet:latest
```

The image is published by GitHub Actions on each push to `main`.

Published platforms:

- `linux/amd64`
- `linux/arm64`

ARM-based Synology models should pull the `linux/arm64` image from the same `latest` tag automatically.

## Prerequisites

- Synology Container Manager is installed.
- Synology can access `ghcr.io`.
- The GHCR package `kankalanet` is public.
- Host port `3000` is available.
- Synology Reverse Proxy will handle HTTPS and certificates.

## GHCR Visibility

The GitHub repository visibility and GHCR package visibility are separate. A public repository can still have a private GHCR package.

This project uses a public GHCR package so Synology can pull without storing a GitHub token.

GitHub package page:

```text
https://github.com/users/kankala/packages/container/package/kankalanet
```

### Unauthorized Error

If Container Manager shows this error, the GHCR package is still private or the visibility change has not propagated yet:

```text
Error response from daemon: Head "https://ghcr.io/v2/kankala/kankalanet/manifests/latest": unauthorized
```

Fix it by checking package visibility:

```text
GitHub -> Packages -> kankalanet -> Package settings -> Change visibility -> Public
```

Then remove any failed/cached image entry on Synology and pull again.

## Container Manager Project

In Synology Container Manager:

1. Open `Project`.
2. Select `Create`.
3. Set project name to `kankalanet`.
4. Choose a project path such as `/volume1/docker/kankalanet`.
5. Select `Create docker-compose.yml` or paste the compose content below.
6. Start the project.

## Project Compose

Use this compose file in Synology Container Manager:

```yaml
services:
  kankalanet:
    image: ghcr.io/kankala/kankalanet:latest
    container_name: kankalanet
    ports:
      - "3000:80"
    restart: unless-stopped
```

This runs nginx inside the container on port `80` and exposes it on Synology host port `3000`.

## Reverse Proxy

In Synology Control Panel, create or update the Reverse Proxy rule:

```text
Source protocol: HTTPS
Source hostname: kankala.net
Source port: 443

Destination protocol: HTTP
Destination hostname: 127.0.0.1
Destination port: 3000
```

SSL certificates should be managed by Synology, not by the container.

## Update Flow

After a new image is pushed to GHCR:

1. Open Container Manager.
2. Go to `Project` -> `kankalanet`.
3. Pull or update the image.
4. Recreate/restart the project.

If using SSH:

```bash
docker pull ghcr.io/kankala/kankalanet:latest
```

On ARM Synology, if an old amd64-only image was cached before multi-arch publishing, remove the old local image and pull again:

```bash
docker image rm ghcr.io/kankala/kankalanet:latest
docker pull ghcr.io/kankala/kankalanet:latest
```

Then restart the Container Manager project.

## Verification

Check these URLs after starting the project:

```text
http://<synology-ip>:3000
https://kankala.net
```

Expected behavior:

- `/` returns the homepage.
- Unknown paths fall back to the app shell.
- `/favicon.svg` returns the SVG favicon.

## Portfolio Subdomain

`portfolio.kankala.net` should be deployed as a separate project/container later.

Recommended mapping:

```text
kankala.net              -> 127.0.0.1:3000 -> kankalanet
portfolio.kankala.net    -> 127.0.0.1:3001 -> portfolio app
```
