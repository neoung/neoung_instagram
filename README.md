# Instagram Clone (React)

인스타그램 UI를 React + Vite로 구현한 프로젝트입니다.

## 로컬 실행

```bash
cd instagram-app
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

## Vercel 배포

### 방법 1: Vercel CLI (가장 빠름)

```bash
cd instagram-app
npm install
npx vercel
```

처음 실행 시 Vercel 계정 로그인 안내가 나옵니다. 브라우저에서 로그인 후 터미널로 돌아와 질문에 답하면 됩니다.

| 질문 | 추천 답변 |
|------|-----------|
| Set up and deploy? | **Y** |
| Which scope? | 본인 계정 선택 |
| Link to existing project? | **N** (처음이면) |
| Project name? | **Enter** (기본값) |
| In which directory is your code? | **./** |
| Want to modify settings? | **N** |

배포 URL이 터미널에 표시됩니다. 이후 업데이트 배포:

```bash
npx vercel --prod
```

### 방법 2: GitHub + Vercel 대시보드

1. GitHub에 `instagram-app` 폴더를 새 저장소로 push
2. [vercel.com](https://vercel.com) 로그인 → **Add New Project**
3. GitHub 저장소 선택
4. **Root Directory**를 `instagram-app`으로 설정 (저장소 루트가 상위 폴더인 경우)
5. Framework Preset: **Vite** (자동 감지)
6. **Deploy** 클릭

Vercel이 자동으로 아래 설정을 사용합니다.

- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

## 사용 이미지

- 게시물: `public/images/img01` ~ `img10`
- 프로필: `public/images/man.png`, `woman.png`
