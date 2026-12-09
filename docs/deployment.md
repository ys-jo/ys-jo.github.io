# GitHub Pages 배포

[English](deployment.en.md)

이 워크플로는 푸시와 풀 리퀘스트에서 사이트 검사와 빌드를 실행합니다. 공개 배포는 `main`에서 워크플로를 직접 실행하고 `deploy`를 선택했을 때 진행됩니다. [워크플로 파일](../.github/workflows/website.yml)

## 배포 전에 확인할 것

```powershell
npm ci
npm run check
npm run build
npm run preview
```

1. 미리보기에서 한국어·영어 홈, 제품 페이지, 가이드와 FAQ를 열어 봅니다.
2. 다운로드와 후원처럼 공개를 기다리는 링크는 준비 중으로 표시되는지 확인합니다.
3. 빌드 출력에서 `robots.txt`, `sitemap-index.xml`, 공유 이미지가 생성됐는지 확인합니다. 페이지의 정식 주소는 브랜드 설정에서 관리합니다. [브랜드 설정](../src/config/brand.ts)

## 승인 후 공개하기

1. 승인된 변경이 GitHub의 `main`에 올라갔는지 확인합니다. 첫 배포라면 저장소 **Settings → Pages**에서 배포 소스를 **GitHub Actions**로 선택합니다. [GitHub Pages 설정 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. **Actions → LayerWorks website → Run workflow**에서 `main`을 선택합니다. 배포가 승인되면 `deploy`를 켜고 실행합니다. [사용자 지정 워크플로 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
3. 배포 작업이 성공하면 실행 결과의 Pages URL에서 홈과 제품 페이지를 열어 확인합니다. `/ko/`와 양쪽 언어의 가이드, `/robots.txt`도 확인합니다.

## 이전 버전으로 돌리기

배포된 변경에 문제가 있으면, 해당 커밋을 되돌리는 새 커밋을 `main`에 준비합니다. 이전에 정상 동작하던 화면이 돌아왔는지 로컬에서 확인한 뒤, 사용자 승인 범위에 맞춰 푸시하고 같은 워크플로로 수동 배포합니다. 이 절차는 Git 이력을 보존합니다.
