# kankalanet

`kankala.net` main homepage.

This repository contains the public site for Kankala Tech, a server operations and infrastructure management service. It explains the service scope and directs visitors to email inquiries and the separate career portfolio.

The hero's infrastructure map is a demonstration, with no access to real server telemetry. Go WebAssembly calculates scenario progress after a visitor selects a simulation. To regenerate the checked-in browser module and matching Go runtime, run `sh scripts/build-simulation.sh` with Go 1.26. The site build uses the generated files without needing Go.

## Site

- Main site: <https://kankala.net>
- Portfolio: <https://portfolio.kankala.net>
- GitHub: <https://github.com/kankala>

## Stack

- Vite
- React
- TypeScript 7 (`typescript@next`)
- `vite-plugin-svgr` for SVG React components
- nginx for static production serving
- Docker / Podman compatible container image
- GitHub Actions for GHCR image publishing

## Project Structure

```text
.
├── .github/workflows/docker-publish.yml
├── nginx/default.conf
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── Dockerfile
├── docker-compose.yml
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.node.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

Use Node 22 for parity with the production Docker build stage.

```bash
nvm use 22
npm install
npm run dev
```

The development server listens on all interfaces by default:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

The build command runs TypeScript checking first, then creates the static output in `dist/`.

## Container

Build the production image:

```bash
podman build -t ghcr.io/kankala/kankalanet:local .
```

Run locally:

```bash
podman run --rm -p 3000:80 ghcr.io/kankala/kankalanet:local
```

Then open:

```text
http://localhost:3000
```

Docker Compose is also provided:

```bash
docker compose up --build
```

## Deployment

On push to `main`, GitHub Actions builds the Docker image and pushes it to GHCR:

```text
ghcr.io/kankala/kankalanet:latest
ghcr.io/kankala/kankalanet:<commit-sha>
```

The GHCR package is public and published for both `linux/amd64` and `linux/arm64`.

Production serving model:

```text
Vite build -> nginx image -> GHCR -> Synology container -> Reverse Proxy
```

Expected Synology mapping:

```text
kankala.net -> localhost:3000 -> container:80
```

For Synology Container Manager Project deployment, see [`SYNOLOGY.md`](./SYNOLOGY.md).

The portfolio subdomain is intended to be served by a separate app/container:

```text
portfolio.kankala.net -> separate portfolio service
```

## Content Policy

The homepage intentionally exposes only public contact and professional summary information.

Do not commit or publish:

- Phone numbers
- Home addresses
- Personal identification data
- Private tokens or credentials
- Original resume files unless explicitly intended for public release

## License

No open-source license is currently declared.
