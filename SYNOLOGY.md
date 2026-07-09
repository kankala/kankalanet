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
- If the GHCR package is private, Synology must be logged in to GHCR with a GitHub token that can read packages.
- Host port `3000` is available.
- Synology Reverse Proxy will handle HTTPS and certificates.

## GHCR Login For Private Package

The GitHub repository visibility and GHCR package visibility are separate. A public repository can still have a private GHCR package.

This project keeps the GHCR package private. Synology must authenticate to GHCR before it can pull `ghcr.io/kankala/kankalanet:latest`.

Create a GitHub token with this minimum permission:

```text
read:packages
```

If GitHub requires repository access for the package, also grant access to the `kankala/kankalanet` repository.

### Option A: Container Manager Registry UI

In Synology Container Manager:

1. Open `Registry`.
2. Add a registry for `ghcr.io`.
3. Username: GitHub username, for example `kankala`.
4. Password/token: GitHub token with `read:packages`.
5. Pull `ghcr.io/kankala/kankalanet:latest`.

### Option B: Synology SSH Login

From Synology SSH:

```bash
docker login ghcr.io -u <github-username>
```

Use the GitHub token with `read:packages` permission as the password.

If Synology uses root-owned Docker credentials for Container Manager, run the login as the same user/context that manages containers. On some DSM setups this means using `sudo`:

```bash
sudo docker login ghcr.io -u <github-username>
```

Do not store the token in this repository or in project files.

### Unauthorized Error

If Container Manager shows this error, Synology is not authenticated to GHCR or the token cannot read the package:

```text
Error response from daemon: Head "https://ghcr.io/v2/kankala/kankalanet/manifests/latest": unauthorized
```

Fix it by logging in to GHCR on Synology with a token that has `read:packages` permission.

If you intentionally want unauthenticated pulls later, make the GHCR package public in GitHub:

```text
GitHub -> Packages -> kankalanet -> Package settings -> Change visibility -> Public
```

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
