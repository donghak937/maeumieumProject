# 마음이음

정기 방문 돌봄을 받는 노인이 매일 음성으로 상태를 전달하고, 사회복지사가 방문 전에 변화를 확인하도록 돕는 서비스입니다.

현재는 개발 명세서의 첫 번째 작업과 전체 제품 UI 데모가 구성되어 있습니다. 노인용 앱과 사회복지사 웹의 주요 기능을 목업 데이터로 모두 둘러볼 수 있습니다. 인증, 데이터베이스 모델, AI 처리, 실제 음성 녹음·업로드, FCM과 서버 저장은 아직 연결하지 않습니다.

## UI 데모 범위

- 노인용 앱: 기기 등록, 이용 동의, 홈, 오늘 질문, 녹음 상태, 업로드, 완료, 활동 카드, 도움 요청, 설정
- 사회복지사 웹: 로그인, 대시보드, 대상자 목록·상세, 위험 알림, 주간 리포트, 활동 카드, 사용자 관리, 감사 로그, 기관 설정
- 모든 개인정보와 분석 결과는 가상의 목업 데이터입니다.

## 저장소 구조

```text
apps/
  elder-app/       Flutter 노인용 앱
  care-console/    Next.js 사회복지사 웹
services/
  api-server/      FastAPI API 서버
  ai-worker/       AI Worker 자리만 예약
packages/
  shared-types/    공통 타입 자리만 예약
  shared-config/   공통 설정 자리만 예약
infra/
  docker/          Docker 관련 문서
  scripts/         운영 스크립트 자리만 예약
docs/              API, DB, 기술 결정 문서
```

## 필요 도구

- Python 3.12 이상
- Node.js 24 이상과 npm
- Flutter 3.44 이상
- Docker Desktop과 Docker Compose

## 환경 변수

루트의 `.env.example`을 `.env`로 복사합니다. 예시 비밀번호는 로컬 개발 전용이며 운영 환경에서 사용하면 안 됩니다.

```powershell
Copy-Item .env.example .env
```

## PostgreSQL과 Redis

```powershell
docker compose up -d postgres redis
docker compose ps
```

종료할 때는 `docker compose down`을 사용합니다.

## FastAPI

```powershell
cd services/api-server
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -e ".[test]"
uvicorn app.main:app --reload
```

확인:

```powershell
Invoke-RestMethod http://127.0.0.1:8000/health
pytest
```

## Next.js

```powershell
cd apps/care-console
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 확인합니다. 프로덕션 빌드는 `npm run build`로 검증합니다.

로그인 미리보기는 `http://localhost:3000/login`, 전체 업무 데모는 `http://localhost:3000/dashboard`에서 시작합니다.

## Flutter

```powershell
cd apps/elder-app
flutter pub get
flutter run
```

Android Studio에서는 모노레포 루트를 그대로 열 수 있습니다. 루트 Gradle 빌드가 `apps/elder-app/android`를 포함된 빌드로 연결합니다. Flutter 중심 작업만 할 때는 `apps/elder-app`을 직접 열어도 됩니다.

루트에서 Gradle 연결과 Android 디버그 빌드를 확인할 수도 있습니다.

```powershell
.\gradlew.bat projects
.\gradlew.bat flutterAndroidDebug
```

정적 검사와 Android 빌드:

```powershell
flutter analyze
flutter build apk --debug
```

## 현재 확인 가능한 API

```text
GET /health
```

업무 API는 이후 단계에서 `/api/v1` 아래에 추가합니다.
