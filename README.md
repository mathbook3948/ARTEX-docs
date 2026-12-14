# ARTEX 가이드

[ARTEX](https://github.com/mathbook3948/ARTEX) 한국어 사용 가이드입니다. [Fumadocs](https://fumadocs.dev)(Next.js) 기반 정적 사이트입니다.

## 로컬에서 보기

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 빌드

```bash
npm run build
```

정적 파일이 `out/`에 생성됩니다. Cloudflare Workers, nginx 등 정적 호스팅이면 어디든 그대로 올리면 됩니다. 하위 경로(예: `https://user.github.io/ARTEX-docs/`)에 배포한다면 `next.config.mjs`에 `basePath`를 지정하세요.

## 구조

| 경로 | 내용 |
|---|---|
| `content/docs/` | 문서 본문(MDX). 섹션 순서는 각 폴더의 `meta.json` |
| `public/screenshots/` | 콘솔 스크린샷(WebP) |
| `components/mdx.tsx` | MDX에서 쓰는 컴포넌트 (`Steps`, `Tabs`, `Callout`, `Screenshot` 등) |
| `lib/translations.ts` | Fumadocs UI 한국어 라벨 |
| `scripts/screenshot.cjs` | 스크린샷 촬영 스크립트 |

## 스크린샷 다시 찍기

ARTEX 저장소에서 mock 데이터로 콘솔을 정적 빌드해 띄운 뒤 촬영합니다.

```bash
cd ARTEX/web && NEXT_EXPORT=1 NEXT_PUBLIC_MOCK=1 npx next build && npx serve out -l 4173
```

```bash
node scripts/screenshot.cjs "/function/tasks/" public/screenshots/console/tasks.png --click "새 작업"
```

PNG로 찍은 뒤 `convert x.png -quality 82 x.webp`(ImageMagick)로 변환합니다. Playwright가 필요합니다.

## Docker로 배포

nginx(비 root, 8080 포트)로 정적 파일을 서빙하는 이미지입니다.

```bash
docker build -t artex-docs .
```

```bash
docker run -d -p 8080:8080 --name artex-docs artex-docs
```

http://localhost:8080 에서 확인합니다. nginx 설정은 `docker/nginx.conf`에 있습니다.

## Cloudflare Workers로 배포

Worker 스크립트 없이 `out/`을 정적 자산으로만 올립니다. 설정은 `wrangler.jsonc`, 응답 헤더는 `public/_headers`(빌드하면 `out/_headers`로 복사됨)에 있습니다. 둘 다 `docker/nginx.conf`와 같은 동작을 내도록 맞춰 두었으니 한쪽을 고치면 다른 쪽도 같이 고칩니다.

Cloudflare 대시보드에서 Workers & Pages > Create > Import a repository로 이 저장소를 연결하고 아래처럼 입력합니다. API 토큰이나 GitHub Actions는 필요 없습니다.

| 항목 | 값 |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |

의존성 설치는 Workers Builds가 `package-lock.json`을 보고 알아서 합니다. Node.js 버전은 `.node-version`(Dockerfile과 같은 22)을 따릅니다.
