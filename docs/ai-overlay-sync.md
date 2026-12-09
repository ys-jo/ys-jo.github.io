# AI Overlay 제품 자료 동기화

[English](ai-overlay-sync.en.md)

AI Overlay의 화면이나 기능이 바뀌면 이 절차에 따라 홈페이지의 설명, 버전, 스크린샷을 업데이트하세요. 동기화 도구는 제품 저장소에서 자료를 읽고 홈페이지에 복사합니다. 평소에는 이 복사본으로 사이트를 빌드하고 미리 볼 수 있습니다.

## 자료 업데이트하기

1. 제품 담당자가 AI Overlay 쪽의 `marketing/`을 갱신하면 **홈페이지 저장소**에서 아래 명령을 실행하세요.

   ```powershell
   npm run sync:ai-overlay -- "<AI Overlay 저장소 경로>"
   npm run sync:ai-overlay -- "<AI Overlay 저장소 경로>" --check
   ```

2. 새 버전과 기능 상태, 스크린샷이 제대로 반영됐는지 살펴보세요. 영어 소개나 기능 설명도 바꿔야 한다면 아래 표에서 파일을 찾아 수정하세요.
3. 타입 검사와 빌드를 실행하세요.

   ```powershell
   npm run check
   npm run build
   ```

두 번째 명령의 `--check`는 홈페이지의 복사본을 원본과 비교합니다. 차이가 있으면 어느 파일을 다시 가져와야 하는지 알려 줍니다. 동기화 도구가 읽는 대상은 제품 소스 파일과 홍보 자료입니다.

## 가져오는 자료

| 제품 저장소에서 읽는 파일 | 홈페이지에 반영되는 내용 |
| --- | --- |
| `marketing/PRODUCT_OVERVIEW.md`의 짧은 소개 | 한국어 제품 설명 |
| `marketing/FEATURES.json` | 기능 설명, 구현 여부, 목표 버전, 기준 버전과 지원 플랫폼 |
| `app_version.py`, `docs/CHANGELOG.md` | 현재 소스 버전과 문서에 기록된 기준 버전의 날짜 |
| `marketing/branding/colors.json`, `desktop/themes.py` | Overlay·Quick Chat 테마와 콘솔별 색상 |
| `desktop/demo_mode.py`, `desktop/desktop_features.py` | 예시 잔여량, 갱신 시간, 경고 색 |
| `marketing/screenshots/`, `marketing/demos/`, `marketing/branding/` | Windows 앱의 PNG·GIF 캡처와 브랜드 자산 |

가져온 제품 정보는 JSON 파일에, 이미지와 GIF는 자산 폴더에 저장됩니다. 페이지에서는 실제 Windows 앱에서 캡처한 화면에 예시 데이터가 들어 있음을 안내합니다. [마케팅 데이터](../src/data/ai-overlay/marketing.json) · [캡처·브랜드 자산](../public/products/ai-overlay/)

## 홈페이지에서 관리하는 항목

| 변경할 내용 | 수정 위치 |
| --- | --- |
| 영어 소개 | [제품 문구](../src/data/ai-overlay/copy.ts) |
| 영어 기능 설명 | 기능 ID에 맞춰 번역을 추가하세요. 번역이 준비되기 전에는 한국어 원문을 보여 줍니다. [기능 번역](../src/data/ai-overlay/index.ts) |
| 대표 화면과 갤러리 | 제품 페이지에서 보여 줄 화면을 고릅니다. 영어 캡처가 있으면 이미지 목록에 연결하세요. 없으면 기본 캡처를 보여 줍니다. [캡처 연결](../src/data/ai-overlay/index.ts) · [제품 페이지](../src/components/AIOverlayPage.astro) |
| 테마와 Qt 위젯 배치 | 새 앱 화면과 브라우저 데모를 나란히 확인하세요. [데모 컴포넌트](../src/components/OverlayDemo.astro) · [데모 스타일](../src/styles/overlay-demo.css) |
| 공개 저장소와 다운로드 링크 | 주소가 공개됐는지 확인한 뒤 추가하세요. [제품 목록](../src/data/products.ts) |

동기화하면 문서 기준 버전과 현재 소스 버전이 갱신됩니다. 기능 목록에서 기준이 `post-`로 시작하는 항목은 개발판 미리 보기에 표시됩니다. 사용자에게 제공하는 다운로드 버전은 제품 목록의 릴리스 항목에서 관리합니다.
