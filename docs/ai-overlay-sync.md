# AI Overlay 제품 자료 동기화

AI Overlay 담당 Codex가 제품 저장소의 `marketing/`을 갱신하면 홈페이지 저장소에서 아래 명령을 실행한다.

```powershell
npm run sync:ai-overlay -- "<AI Overlay 저장소 경로>"
npm run sync:ai-overlay -- "<AI Overlay 저장소 경로>" --check
npm run check
npm run build
```

가져오기 도구는 제품 디렉터리에서 파일을 읽고 홈페이지 저장소에만 쓴다. 앱과 캡처 도구를 실행하지 않으며, 로컬 설정이나 계정·채팅 데이터를 읽지 않는다. 빌드와 개발 서버는 홈페이지에 저장된 스냅샷으로 동작한다.

| 제품 저장소의 입력 | 홈페이지에서의 사용 |
| --- | --- |
| `marketing/PRODUCT_OVERVIEW.md`의 짧은 소개 | 한국어 제품 카드 및 제품 페이지 소개 |
| `marketing/FEATURES.json` | 기능명·설명, 구현 여부, 목표 버전, 문서 기준 버전, 플랫폼 |
| `app_version.py`, `docs/CHANGELOG.md` | 소스 버전과 기준 버전 날짜 |
| `marketing/branding/colors.json`, `desktop/themes.py` | Overlay/Quick Chat 테마 토큰과 독립적인 콘솔 팔레트 |
| `desktop/demo_mode.py`, `desktop/desktop_features.py` | 브라우저 데모의 가상 잔여량·갱신 시간, 경고 색 |
| `marketing/screenshots/`, `marketing/demos/`, `marketing/branding/` | 원본 PNG/GIF와 앱 마크. 페이지에는 캡처 출처와 예시 데이터라는 점을 표기 |

가져온 결과는 `src/data/ai-overlay/marketing.json`과 `public/products/ai-overlay/`에 저장한다. `--check`는 원본과 복사본을 비교해 차이가 있으면 실패한다. 영문 소개는 `src/data/ai-overlay/copy.ts`, 기능 번역은 `src/data/ai-overlay/index.ts`의 기능 ID에 맞춰 수정한다. 새 기능은 영문 번역이 들어올 때까지 한국어 원문으로 표시한다.

제품 스크린샷을 선택하는 곳은 `OverlayArtwork.astro`와 `AIOverlayPage.astro`다. 이름을 바꾸거나 새 캡처를 노출할 때 이곳을 수정한다. 파일이 빠지면 해당 캡처나 링크를 숨긴다. 테마 추가나 Qt 위젯 레이아웃 변경이 있을 때는 캡처와 `OverlayDemo.astro`, `overlay-demo.css`의 브라우저 재현을 함께 대조한다.

공개 저장소와 다운로드의 주소는 공개가 확인된 뒤 `src/data/products.ts`에 넣는다. 로컬 소스 버전과 문서 기준 버전은 자동으로 가져오되, 공개 릴리스 데이터는 별도로 관리한다.
