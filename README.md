# LayerWorks

[English](README.en.md)

**LayerWorks**는 일상적인 업무에 도움이 되는 데스크톱 도구를 만드는 독립 소프트웨어 스튜디오입니다. 이 저장소에서 공식 홈페이지를 관리합니다. 첫 제품인 AI Overlay의 기능과 실제 Windows 화면을 살펴보고, 브라우저에서 위젯을 체험할 수 있습니다.

## 빠른 시작

Node.js 22.x(22.12 이상) 또는 24 이상과 npm이 필요합니다. 저장소 폴더에서 아래 명령을 실행하세요.

```powershell
npm ci
npm run dev
```

| 페이지 | 한국어 | 영어 |
| --- | --- | --- |
| LayerWorks 홈 | [홈 열기](http://localhost:4321/ko/) | [Open home](http://localhost:4321/) |
| AI Overlay | [제품 보기](http://localhost:4321/ko/products/ai-overlay/) | [View product](http://localhost:4321/products/ai-overlay/) |
| AI Overlay 가이드 | [가이드와 FAQ](http://localhost:4321/ko/products/ai-overlay/guide/) | [Guide and FAQ](http://localhost:4321/products/ai-overlay/guide/) |

## 자주 쓰는 명령

| 명령 | 용도 |
| --- | --- |
| `npm run check` | Astro와 TypeScript 검사 |
| `npm run build` | `dist/`에 정적 사이트 생성 |
| `npm run preview` | 빌드 결과를 브라우저에서 확인 |

## 어디를 수정하나요?

| 변경할 내용 | 파일 |
| --- | --- |
| 스튜디오 이름, 로고, GitHub, 후원·피드백 링크 | [브랜드 설정](src/config/brand.ts) |
| 제품 추가, 공개 상태, 다운로드 링크 | [제품 목록](src/data/products.ts) |
| 언어, 공통 화면 문구 | [번역 파일](src/i18n/) |
| 공통 색상, 글꼴, 반응형 레이아웃 | [스타일](src/styles/global.css) |

새 제품을 추가하려면 제품 목록에 고유한 `slug`와 한국어·영어 설명을 적고, 준비된 로고와 이미지를 넣으세요. 이 항목에서 제품 카드와 소개 페이지를 함께 만듭니다. 버전과 공개 다운로드 주소를 확인한 뒤 `release`를 채우면 됩니다.

## 문서

- [개발 계획과 다음 작업](docs/development-plan.md)
- [AI Overlay 자료 동기화](docs/ai-overlay-sync.md)
- [GitHub Pages 배포](docs/deployment.md)
- [저장소 작업 지침](AGENTS.md)
