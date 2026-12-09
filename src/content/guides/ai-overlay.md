---
title: AI Overlay 설치·연결 가이드
description: Windows에서 AI Overlay를 처음 실행하고 Codex, Claude Code, Gemini(Antigravity)를 연결하는 방법을 알아보세요.
referenceVersion: v0.7.2
---

## 설치 전에

Windows 10 또는 11과 Python 3.10 이상이 필요합니다. PowerShell에서 `py -3 --version`을 실행하면 설치 스크립트가 사용할 Python 버전을 확인할 수 있습니다.

이 가이드는 제품 문서에 나온 **소스 ZIP**을 기준으로 작성했습니다. 공개 배포 파일이 준비되면 제품 페이지에서 안내합니다. [다운로드 안내](../#setup)

## 설치와 첫 실행

1. 소스 ZIP을 받은 경우 폴더에 압축을 풀어 주세요. AI Overlay가 이미 실행 중이면 Windows 트레이 메뉴에서 종료합니다.
2. 압축을 푼 폴더에서 `install_and_run.bat`를 실행합니다. 스크립트가 가상 환경을 만들고 필요한 패키지를 설치한 뒤 앱을 엽니다. 설치가 끝나면 다음부터는 같은 폴더의 `run.bat`로 실행할 수 있습니다.
3. 작업 표시줄 알림 영역에서 AI Overlay 아이콘을 찾아 **계정 연결 센터**를 엽니다. 아이콘이 보이지 않으면 숨겨진 아이콘 펼치기 메뉴를 확인하세요.

## AI 서비스 연결

연결 센터에서 쓸 서비스를 찾아 **연동 테스트**를 누릅니다. CLI가 설치되어 있지 않거나 로그인이 필요하면 해당 서비스의 **설치** 또는 **로그인**을 선택한 뒤 테스트를 다시 실행하세요. 터미널에서 직접 연결하려면 앱을 실행한 것과 같은 Windows 계정으로 PowerShell을 엽니다.

### Codex

```powershell
codex --version
codex login
codex login status
```

브라우저 로그인이 끝날 때까지 터미널을 열어 두세요. 브라우저에서 완료했는데 터미널에 결과가 돌아오지 않는다면, 계정이나 워크스페이스에서 기기 코드 로그인이 허용되는지 확인한 뒤 `codex login --device-auth`를 실행할 수 있습니다. [Codex 인증 안내](https://learn.chatgpt.com/docs/auth?surface=cli)

### Claude Code

```powershell
claude --version
claude auth login
claude auth status
```

CLI에서 `/login`을 안내하면 `claude`를 실행한 뒤 그 안에서 `/login`을 입력하세요. Claude Code 자동 사용량 조회는 실험 기능이며 기본값은 꺼짐입니다. 필요하면 연결 센터에서 켤 수 있습니다. [Claude Code CLI 안내](https://code.claude.com/docs/en/cli-reference)

### Gemini · Antigravity

```powershell
agy --version
agy
```

CLI 화면에서 로그인합니다. `/exit`로 PowerShell에 돌아와 `agy usage --json`을 실행하면 CLI에서 잔여량이 조회되는지 확인할 수 있습니다. [Antigravity 사용량 안내](https://antigravity.google/docs/cli/commands/usage/)

터미널에서 다른 계정으로 바꿨다면 연결 센터에서 **수동 연동 → 새 계정 변경 반영**을 선택하고 테스트를 다시 실행하세요.

## 설치 후 확인

- **사용량**을 확인하려면 위젯 아래의 **Updated** 또는 트레이의 **지금 갱신**을 누릅니다. 위젯에서 서비스별 잔여량과 초기화까지 남은 시간을 확인하세요.
- **Quick Chat**은 위젯 말풍선이나 트레이의 **AI 질문**에서 엽니다. 연결한 서비스와 모델을 고르고 질문을 보내면 연결한 서비스의 사용량이나 크레딧이 차감될 수 있습니다.
- 설치 전에도 브라우저 데모에서 테마를 바꾸고 예시 Quick Chat 답변을 볼 수 있습니다. [브라우저 데모](../#demo)

## FAQ

### 설치 화면에서 Python을 찾지 못한다고 나와요

PowerShell에서 `py -3 --version`을 확인하세요. Python이나 Windows용 `py` 실행기를 찾지 못하면 설치를 확인한 뒤 새 PowerShell을 열고 `install_and_run.bat`를 다시 실행합니다.

### 설치한 CLI가 연결 센터에 표시되지 않아요

새 PowerShell을 열고 해당 CLI의 버전 명령을 실행하세요. 터미널에서 버전이 확인되면 AI Overlay도 트레이에서 종료한 뒤 다시 엽니다. Codex 설치본이 여러 개라면 `Get-Command codex -All`로 어떤 실행 파일이 잡히는지 확인하세요.

### 로그인은 됐는데 사용량이 비어 있어요

연결 센터에서 해당 서비스의 **연동 테스트**를 다시 실행하세요. 로그인 성공 여부와 사용량 조회 성공 여부는 각각 확인할 수 있습니다. Claude Code 자동 조회는 실험 기능을 켠 경우에 실행됩니다. ChatGPT 웹 한도는 위젯 설정에서 수동으로 입력합니다.

### 위젯이 보이지 않거나 다른 모니터에 떠요

트레이에서 **설정 → 화면 설정**을 열어 모니터와 위치를 다시 선택하세요. 설정 화면에서 위젯 크기와 불투명도도 조절할 수 있습니다.

### 앱 언어와 글꼴은 어디서 바꾸나요?

v0.7.2 이후 개발판에서는 **설정 → 화면 설정**에서 한국어 또는 영어를 고를 수 있습니다. 여기서 앱 글꼴도 바꾸기 전에 미리 볼 수 있습니다. **저장 및 적용**을 누르면 작성 중인 질문과 첨부를 유지하면서 열려 있는 Quick Chat과 답변 창에도 언어 설정이 적용됩니다. [설정 화면 보기](../#screenshots)

### Quick Chat에서 쓰던 모델이 목록에서 사라졌어요

v0.7.2 이후 개발판에서는 Codex나 Gemini의 선택 모델이 갱신된 목록에서 빠지면 CLI 기본 모델로 바꿀 수 있습니다. 전환해도 작성 중인 질문은 남아 있습니다.

### 앱 폴더를 옮기면 설정이 사라지나요?

설정과 로컬 데이터베이스는 `%LOCALAPPDATA%\AIOverlay`를 사용합니다. Windows 자동 시작을 켜 둔 경우에는 앱을 새 폴더로 옮긴 뒤 자동 시작 설정을 다시 저장해 실행 경로를 갱신하세요.

### 대화와 요청 기록은 어디에 저장되나요?

대화 기록과 요청 통계는 각각 설정에서 켤 수 있으며, 기본값은 꺼짐입니다. 켜면 이 PC에 저장됩니다. 계정 로그인은 연결한 공식 CLI에서 관리합니다.
