# LayerWorks

LayerWorks는 업무용 데스크톱 도구를 만드는 독립 소프트웨어 스튜디오입니다. 이 저장소는 공식 홈페이지를 관리합니다.

## 로컬에서 열기

Node.js 22.12 이상 또는 24 LTS와 npm이 필요합니다.

```powershell
npm ci
npm run dev
```

영어 홈은 [localhost:4321](http://localhost:4321/), 한국어 홈은 [localhost:4321/ko](http://localhost:4321/ko/)에서 확인할 수 있습니다.

```powershell
npm run check
npm run build
npm run preview
```

정적 빌드 결과는 `dist/`에 생성됩니다. 로컬 확인 작업은 GitHub Pages에 영향을 주지 않습니다.

## 브랜드와 제품 관리

| 변경할 내용 | 위치 |
| --- | --- |
| 스튜디오 이름, 로고 경로, 사이트 URL, GitHub, 후원·피드백 채널 | `src/config/brand.ts` |
| 제품 이름, 공개 상태, 플랫폼, 색상, 설명, 저장소, 릴리스, 이미지 | `src/data/products.ts` |
| 언어 정보, UI 문구 | `src/i18n/` |
| 디자인 토큰, 반응형 레이아웃 | `src/styles/global.css` |
| GitHub 연동과 배포까지의 로드맵 및 검증 기록 | [개발 계획](docs/development-plan.md) |
| AI Overlay 설명, 검증 기준 버전, 기능, 화면 캡처 동기화 | [AI Overlay 연동](docs/ai-overlay-sync.md) |

제품을 추가하려면 제품 데이터에 고유한 `slug`, 로고, 언어별 설명을 추가합니다. 홈페이지 카드와 소개 경로는 같은 데이터에서 생성됩니다. 공개 스크린샷은 `image`에 등록하고 확인된 공개 버전과 다운로드는 `release`에 등록합니다. 공식 링크를 확인하기 전에는 해당 설정을 `null`로 둡니다.
