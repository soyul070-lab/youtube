# ORBIT — 감정과 궤도로 탐색하는 새로운 비디오 공간

감정(고요·몰입·역동·심야)과 궤도 깊이에 따라 큐레이션된 영상을 탐색하고 감상할 수 있는 인터랙티브 비디오 아카이브 웹 애플리케이션입니다.

## GitHub Pages 배포 방법 (2가지 중 선택)

### 방법 1: GitHub Actions 자동 배포 (권장)
1. 저장소를 GitHub의 `main` 또는 `master` 브랜치로 푸시합니다.
2. GitHub 저장소 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
3. 푸시 시 `.github/workflows/deploy.yml`이 자동으로 빌드 및 배포를 수행합니다.

### 방법 2: `/docs` 브랜치 정적 배포 (빌드 없이 바로 게시)
1. GitHub 저장소 **Settings → Pages → Build and deployment → Source**에서 **Deploy from a branch**를 선택합니다.
2. Branch를 `main` (또는 `master`), 폴더를 **`/docs`**로 선택하고 **Save**를 누릅니다.
3. 코드를 수정한 경우 아래 명령어로 `docs/` 폴더를 최신화할 수 있습니다.

```bash
npm run build:pages
```

## 로컬 실행

```bash
npm install
npm run dev
```
