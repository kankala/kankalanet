# kankalanet - 메인 홈페이지 구축 계획

## 프로젝트 정보

| 항목 | 값 |
|---|---|
| GitHub | `github.com/kankala/kankalanet` |
| 도메인 | `kankala.net` |
| 컨테이너 이미지 | `ghcr.io/kankala/kankalanet` |
| 이미지 공개 범위 | GHCR private, Synology에서 인증 후 pull |
| Docker Hub | 사용하지 않음 |
| 스택 | Vite + React + TypeScript 7 + vite-plugin-svgr |
| 웹서버 | nginx, 컨테이너 내부 80 포트 |
| Synology 포트 | 호스트 3000 -> 컨테이너 80 |
| SSL | Synology Reverse Proxy / 인증서가 담당 |

---

## 컨테이너 운영 원칙

이 프로젝트는 Docker 컨테이너로 배포하지만 Docker Hub는 사용하지 않는다.

- `Dockerfile`은 반드시 생성한다. Vite 빌드 산출물을 nginx 이미지에 포함하기 위한 빌드 정의 파일이다.
- `.dockerignore`도 생성한다. 불필요한 파일이 Docker build context에 포함되지 않도록 한다.
- `docker-compose.yml`도 생성한다. 로컬 테스트와 Synology 실행 기준을 맞추기 위한 파일이다.
- 이미지 저장소는 Docker Hub가 아니라 GHCR만 사용한다.
- GHCR 이미지는 private으로 유지한다.
- Synology는 GHCR 인증 후 `ghcr.io/kankala/kankalanet:latest`를 pull한다.
- Synology 실행 포트는 `3000:80`으로 고정한다.

흐름 요약:

```text
Dockerfile -> GitHub Actions build -> GHCR private push -> Synology authenticated pull -> 3000:80 실행
```

---

## 현재 저장소 상태 및 정리

현재 저장소는 아직 실제 Vite 앱이 생성되지 않은 초기 상태다.

```
kankalanet/
├── .git/
├── .gitattributes
├── .gitignore          # Node/Vite 기준
├── opencode.json
└── PLAN.md
```

정리 항목:

- 임시 `test/` 디렉토리는 삭제 완료.
- `.gitignore`는 Node/Vite/Docker 기준으로 교체 완료.
- 비어 있지 않은 저장소이므로 `npm create vite@latest .`를 바로 실행하지 않는다.
- 권장 방식은 임시 디렉토리에 Vite 프로젝트를 생성한 뒤 필요한 파일만 루트로 복사하는 방식이다.

예상 `.gitignore` 주요 항목:

```gitignore
node_modules/
dist/
.env
.env.*
!.env.example
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
.DS_Store
```

---

## 디렉토리 구조

```
kankalanet/
├── .github/
│   └── workflows/
│       └── docker-publish.yml        # GitHub Actions: GHCR private image build & push
│
├── nginx/
│   └── default.conf                  # 정적 서빙, SPA fallback, 캐시/압축/보안 헤더
│
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── og-image.svg                  # SNS 공유용 이미지
│
├── src/
│   ├── assets/                        # SVG 아이콘/일러스트 등
│   ├── App.tsx                       # 메인 페이지
│   ├── App.css                       # 페이지 스타일
│   ├── main.tsx                      # React 진입점
│   └── index.css                     # 글로벌 스타일, 변수, reset
│
├── .dockerignore
├── Dockerfile                        # multi-stage build: node -> nginx
├── docker-compose.yml                # 로컬/Synology 테스트용
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## 홈페이지 콘텐츠 방향

이력서 내용을 기반으로 하되, 공개 웹사이트에 과도한 개인정보를 노출하지 않는다.

공개 권장:

- 이름: 박민재
- 포지션: AI 기반으로 개발 공수를 단축하는 1인 총괄 풀스택/Golang 개발자
- 이메일: `kankala86@gmail.com`
- 홈페이지: `https://kankala.net`
- 포트폴리오: `https://portfolio.kankala.net` 별도 서브도메인으로 연결
- 핵심 역량: Golang, React/TypeScript, Angular, Node.js, Docker, Kubernetes, AWS, Nginx, Prometheus/Grafana, MQTT, gRPC-Web, Modbus, Win32 API
- 경력 요약: 총 12년, 1인 총괄 개발/인프라/SRE/산업 장비/웹 시스템 경험
- 프로젝트 요약: 수력 검침 시스템, 자동차 검사기기, 해외 솔루션, 광선로 절체 모니터링, DID 광고 솔루션, ERP/통신판매 시스템
- 다운로드 또는 문의 CTA: 이력서/스킬 인벤토리 파일은 공개 여부 결정 후 별도 제공

비공개 권장:

- 휴대폰 번호
- 상세 주소
- 주민/나이 등 불필요한 개인 식별 정보
- 이력서 원본 PDF/문서 전체 공개 여부는 별도 결정

메인 섹션 구성:

1. Hero: 한 줄 포지셔닝, 짧은 소개, 연락 CTA
2. Core Value: 1인 총괄 개발, AI 활용 생산성, 인프라까지 가능한 풀스택
3. Skills: Backend, Frontend, Infra/DevOps, Protocol/Industrial, Desktop 분류
4. Experience Highlights: 최근/핵심 경력 중심 요약
5. Projects: 대표 프로젝트 카드 4~6개
6. Contact: 이메일 링크, GitHub 링크, 포트폴리오 서브도메인 링크, 필요 시 이력서 다운로드

SEO 기본값:

- title: `박민재 | Golang 풀스택 개발자`
- description: `AI 기반으로 개발 공수를 단축하는 12년 경력의 1인 총괄 풀스택/Golang 개발자. 웹, 인프라, 산업 장비, DevOps까지 end-to-end로 구현합니다.`
- canonical: `https://kankala.net/`
- Open Graph: title/description/image/url 설정

---

## nginx 설정

`nginx/default.conf`는 정적 파일 서빙과 SPA fallback을 담당한다.

```nginx
server {
    listen 80;
    server_name kankala.net;

    root /usr/share/nginx/html;
    index index.html;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;

    add_header X-Content-Type-Options nosniff always;
    add_header X-Frame-Options SAMEORIGIN always;
    add_header Referrer-Policy strict-origin-when-cross-origin always;

    location /assets/ {
        try_files $uri =404;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
        add_header Cache-Control "no-cache";
    }
}
```

주의:

- SSL은 Synology Reverse Proxy가 처리하므로 컨테이너는 HTTP 80만 사용한다.
- Synology에서는 호스트 3000 포트를 컨테이너 80으로 매핑한다.

---

## Dockerfile

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

`.dockerignore` 필수 항목:

```dockerignore
.git
.github
node_modules
dist
.env
.env.*
npm-debug.log*
Dockerfile
docker-compose.yml
PLAN.md
```

---

## Vite 설정

SVG 아이콘과 간단한 일러스트를 React 컴포넌트처럼 쓰기 위해 `vite-plugin-svgr`를 사용한다.

TypeScript는 7.x를 기본으로 사용한다. TypeScript 7은 Go 기반 native compiler이며 `tsc`와 언어 서버 성능이 크게 개선되었으므로, 새 프로젝트인 이 저장소에는 초기 생성 시점부터 7.x 기준 설정을 적용한다.

주의:

- `typescript-eslint`처럼 TypeScript compiler API에 직접 의존하는 도구는 TypeScript 7 API 호환성을 확인한 뒤 도입한다.
- 필요하면 TypeScript 6 호환 패키지(`@typescript/typescript6`)를 별도로 병행할 수 있지만, 초기 홈페이지 구현에는 기본 `typescript` 7.x만 사용한다.

설치:

```bash
npm install -D typescript vite @vitejs/plugin-react vite-plugin-svgr
npx tsc --version
```

`tsconfig.app.json` 주요 기준:

```json
{
  "compilerOptions": {
    "target": "ES2025",
    "lib": ["ES2025", "DOM"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "rootDir": "./src",
    "types": [],
    "noUncheckedSideEffectImports": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src"]
}
```

TypeScript 7 호환 원칙:

- `rootDir`는 `./src`로 명시한다.
- `types`는 필요한 전역 타입만 명시하고, 기본은 빈 배열로 둔다.
- `moduleResolution`은 `bundler`를 사용한다.
- `baseUrl`은 사용하지 않는다. 경로 별칭이 필요하면 `paths`에 프로젝트 루트 기준 상대 경로를 직접 쓴다.
- `target: es5`, `downlevelIteration`, `moduleResolution: node/node10`, `moduleResolution: classic`은 사용하지 않는다.
- `esModuleInterop` 또는 `allowSyntheticDefaultImports`를 `false`로 설정하지 않는다.

`vite.config.ts` 예시:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  plugins: [react(), svgr()],
  base: '/',
  build: {
    outDir: 'dist',
  },
})
```

사용 예시:

```tsx
import GoIcon from './assets/go.svg?react'

export function SkillIcon() {
  return <GoIcon aria-hidden="true" />
}
```

용도:

- 기술 스택 아이콘
- 프로젝트 카드 아이콘
- Hero 섹션의 간단한 라인 일러스트
- 외부 이미지 의존도를 줄이고 정적 사이트를 가볍게 유지

---

## docker-compose.yml

로컬 및 Synology 포트 정책을 3000으로 맞춘다.

```yaml
services:
  kankalanet:
    build: .
    image: ghcr.io/kankala/kankalanet:local
    ports:
      - "3000:80"
    restart: unless-stopped
```

로컬 확인:

- `docker compose up --build`
- 브라우저: `http://localhost:3000`

Podman을 직접 사용하는 WSL 환경에서는 Docker Desktop 연동 대신 다음 흐름으로 동일하게 확인할 수 있다.

- `podman build -t ghcr.io/kankala/kankalanet:local .`
- `podman run --rm -p 3000:80 ghcr.io/kankala/kankalanet:local`

---

## GitHub Actions - GHCR private 배포

Docker Hub는 사용하지 않고 GHCR만 사용한다.

```yaml
name: Build and Push Docker Image

on:
  push:
    branches: [main]
  workflow_dispatch:

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: kankala/kankalanet

jobs:
  build-and-push:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write

    steps:
      - uses: actions/checkout@v4

      - uses: docker/setup-buildx-action@v3

      - name: Login to GHCR
        uses: docker/login-action@v3
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Build and Push
        uses: docker/build-push-action@v6
        with:
          context: .
          push: true
          tags: |
            ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:latest
            ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
```

Private GHCR 주의사항:

- GitHub Actions는 `GITHUB_TOKEN`으로 push 가능하다.
- Synology에서 private image를 pull하려면 GHCR 인증이 필요하다.
- 인증용 GitHub PAT는 최소 권한 원칙으로 `read:packages` 중심으로 발급한다.
- Synology Container Manager 또는 SSH Docker login에서 `ghcr.io` 로그인 후 pull한다.

Synology SSH 예시:

```bash
docker login ghcr.io -u <github-username>
docker pull ghcr.io/kankala/kankalanet:latest
```

---

## Synology 배포 흐름

```
1. main 브랜치 push
       ↓
2. GitHub Actions: Docker image build -> GHCR private push
       ↓
3. Synology Container Manager 또는 SSH에서 GHCR 인증
       ↓
4. ghcr.io/kankala/kankalanet:latest pull
       ↓
5. 컨테이너 실행: 호스트 3000 -> 컨테이너 80
       ↓
6. Synology Reverse Proxy:
   https://kankala.net -> http://127.0.0.1:3000
       ↓
7. 사용자 접속: https://kankala.net
```

---

## 구현 순서

| 단계 | 내용 |
|---|---|
| 1 | 임시 `test/` 삭제 |
| 2 | `.gitignore`를 Node/Vite 기준으로 교체 |
| 3 | 임시 디렉토리에 `npm create vite@latest`로 React TS 프로젝트 생성 |
| 4 | 생성된 Vite 파일을 현재 저장소 루트로 복사 |
| 5 | TypeScript 7.x 버전 확인 및 `tsconfig.app.json`을 TS7 기준으로 정리 |
| 6 | `vite-plugin-svgr` 설치 및 `vite.config.ts` 설정 |
| 7 | 이력서 기반 `App.tsx`, `App.css`, `index.css` 작성 |
| 8 | SVG 아이콘/일러스트를 `src/assets/`에 배치 |
| 9 | SEO meta, favicon, robots.txt 구성 |
| 10 | `nginx/default.conf` 작성 |
| 11 | `.dockerignore`, `Dockerfile`, `docker-compose.yml` 작성 |
| 12 | `.github/workflows/docker-publish.yml` 작성 |
| 13 | `npx tsc --noEmit`로 타입 체크 확인 |
| 14 | `npm run build`로 프론트 빌드 확인 |
| 15 | `docker compose up --build` 후 `http://localhost:3000` 확인 |
| 16 | GitHub push 후 Actions 성공 확인 |
| 17 | Synology GHCR 인증 후 private image pull |
| 18 | Synology Reverse Proxy를 `127.0.0.1:3000`으로 연결 |

---

## 검증 체크리스트

- `npm install` 또는 `npm ci` 성공
- `npx tsc --version`이 TypeScript 7.x를 출력
- `npx tsc --noEmit` 성공
- SVG를 `?react` import로 사용할 수 있는지 확인
- `npm run build` 성공
- Docker image build 성공
- `docker compose up --build` 후 `http://localhost:3000` 접속 성공
- 새로고침 및 임의 경로 접근 시 SPA fallback 정상 동작
- Synology에서 GHCR private image pull 성공
- `https://kankala.net` SSL 접속 성공
- 모바일/데스크톱 반응형 확인
- Lighthouse 기본 점검: performance, accessibility, SEO
- 공개하면 안 되는 전화번호/상세주소가 페이지에 포함되지 않았는지 확인
