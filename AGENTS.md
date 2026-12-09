# LayerWorks 홈페이지 작업 지침

[English](AGENTS.en.md)

## 제품 자료와 공개 정보

- 홈페이지는 정적 사이트로 관리한다. AI Overlay 제품 저장소는 읽기 전용으로 사용한다.
- AI Overlay 화면과 기능은 제품 저장소의 `marketing/`과 실제 위젯 소스를 기준으로 한다. 검토한 자료를 가져오면 일반 빌드는 홈페이지에 저장된 자료를 사용한다. [동기화 절차](docs/ai-overlay-sync.md)
- 공개 GitHub 저장소, 릴리스, 다운로드, 후원은 확인된 주소로 연결한다. 확인 전에는 설정을 비우고 준비 상태를 표시한다. 실제 앱 캡처와 디자인 시안에는 각각 출처를 표시한다.

## 사이트 구현

- 스튜디오 이름, 로고, 사이트 URL, GitHub, 후원·피드백 링크는 [브랜드 설정](src/config/brand.ts)에 둔다. 제품별 메타데이터는 [제품 목록](src/data/products.ts)에서 관리한다.
- 공통 화면은 한국어와 영어를 제공한다. 공통 UI 문구는 `src/i18n/messages.ts`, 제품 설명은 제품 데이터에서 관리한다. 언어별 경로에는 `localizedPath`를 사용한다.
- 정적 HTML과 CSS를 기본으로 하고 필요한 인터랙션에 Astro 스크립트를 쓴다. 브라우저에 API 토큰을 전달하거나 방문자 추적 스크립트를 추가하지 않는다.

## 검증과 Git

- 변경 후 `npm run check`와 `npm run build`를 실행한다. 화면 변경은 데스크톱과 모바일, 키보드 조작, 라이트·다크 모드에서 확인한다.
- 기존 Git 이력을 보존하고 기능 단위로 Conventional Commit을 만든다. 원격 Push와 실제 배포에는 각각 사용자 승인을 받는다.
