# AI Overlay 제품 자료 동기화

[English](ai-overlay-sync.en.md)

AI Overlay의 소개, 기능 상태, 버전, 캡처를 홈페이지에 반영하는 절차다. 제품 저장소를 읽기 전용으로 사용하며 가져온 파일로 일반 빌드와 개발 서버를 실행한다.

## 자료 업데이트하기

1. 제품 담당자가 AI Overlay 저장소의 `marketing/`을 갱신하면 **홈페이지 저장소**에서 다음 명령을 실행한다.

   ```powershell
   npm run sync:ai-overlay -- "<AI Overlay 저장소 경로>"
   npm run sync:ai-overlay -- "<AI Overlay 저장소 경로>" --check
   ```

2. 버전과 기능 상태, 화면 캡처가 맞는지 확인한다. 영어 소개나 기능 설명이 바뀌었으면 아래의 번역 파일도 수정한다.
3. 타입 검사와 빌드를 실행한다.

   ```powershell
   npm run check
   npm run build
   ```

`--check`는 제품 자료와 홈페이지 파일 사이에 차이가 있으면 실패한다. 가져오기 도구는 소스 파일과 마케팅 자산만 읽는다.

## 가져오는 자료

| 제품 저장소의 입력 | 홈페이지에서의 사용 |
| --- | --- |
| `marketing/PRODUCT_OVERVIEW.md`의 짧은 소개 | 한국어 제품 설명 |
| `marketing/FEATURES.json` | 기능명·설명, 구현 여부, 목표 버전, 기준 버전, 플랫폼 |
| `app_version.py`, `docs/CHANGELOG.md` | 현재 소스 버전과 문서 기준 버전의 날짜 |
| `marketing/branding/colors.json`, `desktop/themes.py` | Overlay·Quick Chat 테마와 콘솔별 색상 |
| `desktop/demo_mode.py`, `desktop/desktop_features.py` | 예시 잔여량, 갱신 시간, 경고 색 |
| `marketing/screenshots/`, `marketing/demos/`, `marketing/branding/` | Windows 앱의 PNG·GIF 캡처와 브랜드 자산 |

가져온 자료는 [마케팅 데이터](../src/data/ai-overlay/marketing.json)와 [캡처·브랜드 자산](../public/products/ai-overlay/)에 저장된다. 페이지에는 Windows 앱 캡처의 출처와 예시 데이터 사용 여부를 표시한다.

## 홈페이지에서 관리하는 항목

| 변경할 내용 | 수정 위치 |
| --- | --- |
| 영어 소개 | [제품 문구](../src/data/ai-overlay/copy.ts) |
| 영어 기능 설명 | [기능 ID별 번역](../src/data/ai-overlay/index.ts). 번역 전에는 한국어 원문 표시 |
| 대표 캡처와 갤러리 구성 | [대표 캡처](../src/components/OverlayArtwork.astro), [제품 페이지](../src/components/AIOverlayPage.astro). 파일이 빠지면 해당 캡처나 링크를 숨김 |
| 테마 추가, Qt 위젯 레이아웃 변경 | 새 캡처를 [브라우저 데모](../src/components/OverlayDemo.astro), [데모 스타일](../src/styles/overlay-demo.css)과 대조 |
| 공개 저장소와 다운로드 링크 | 공개 확인 후 [제품 목록](../src/data/products.ts)에 등록 |

문서 기준 버전과 현재 소스 버전은 동기화로 갱신한다. 사용자가 다운로드할 공개 버전은 제품 목록의 릴리스 정보에서 관리한다.
