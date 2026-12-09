---
title: AI Overlay setup guide
description: Learn how to start AI Overlay on Windows, connect Codex, Claude Code, or Gemini (Antigravity), and fix common setup problems.
referenceVersion: v0.7.2
---

## Before you install

You’ll need Windows 10 or 11 and Python 3.10 or later. In PowerShell, run `py -3 --version` to see which Python version the setup script will use.

This guide follows the **source ZIP** described in the product documentation. The product page will list the download when a public package is available. [Download status](../#setup)

## Install and open the app

1. If you have the source ZIP, extract it to a folder. If AI Overlay is already running, quit it from the Windows tray.
2. Run `install_and_run.bat` from the extracted folder. It creates a virtual environment, installs the required packages, and opens the app. After setup, you can start AI Overlay with `run.bat` in the same folder.
3. Find the AI Overlay icon in the Windows notification area and open **Connection Center**. Check the hidden icons menu if the icon isn’t visible.

## Connect an AI service

In Connection Center, find the service you want and run its connection test. If the CLI is missing or needs a login, use the **Install** or **Sign in** action for that service, then test again. For manual setup, open PowerShell under the same Windows account that runs AI Overlay.

### Codex

```powershell
codex --version
codex login
codex login status
```

Keep the terminal open until the browser sign-in finishes. If the browser completes sign-in and the terminal is still waiting, check whether your account or workspace allows device code sign-in. If it does, you can run `codex login --device-auth`. [Codex authentication guide](https://learn.chatgpt.com/docs/auth?surface=cli)

### Claude Code

```powershell
claude --version
claude auth login
claude auth status
```

If the CLI directs you to `/login`, start `claude` and run `/login` there. Automatic Claude Code quota checks are experimental and off by default. You can turn them on in Connection Center. [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference)

### Gemini · Antigravity

```powershell
agy --version
agy
```

Sign in inside the CLI. Use `/exit` to return to PowerShell, then run `agy usage --json` to check whether the CLI can read your remaining quota. [Antigravity quota guide](https://antigravity.google/docs/cli/commands/usage/)

If you switch accounts in the terminal, open the manual connection panel in Connection Center, apply the account change, and run the test again.

## Check your setup

- To check **usage**, click **Updated** on the widget or refresh from the tray. The widget shows what’s left for each service and how long it has until the quota resets.
- To open **Quick Chat**, use the widget’s chat icon or the tray menu. Choose a connected service and model. Sending a message may use quota or credits with that provider.
- You can also try the themes and replay a sample Quick Chat reply in the browser before installing. [Browser demo](../#demo)

## FAQ

### Setup can’t find Python. What should I check?

Run `py -3 --version` in PowerShell. If Windows can’t find Python or the `py` launcher, check your Python installation, open a new PowerShell window, and run `install_and_run.bat` again.

### Why can’t Connection Center find the CLI I installed?

Open a new PowerShell window and run that CLI’s version command. If the terminal reports a version, quit AI Overlay from the tray and reopen it. If you have more than one Codex installation, run `Get-Command codex -All` to see which executable Windows finds.

### I’m signed in. Why is my usage missing?

Run the service’s connection test again. Connection Center reports sign-in status and quota checks separately. Automatic Claude Code quota checks require the experimental option. You can enter ChatGPT web limits manually in the widget settings.

### What if the widget shows up on the wrong monitor?

Open Settings from the tray and choose your monitor and position under the display settings. You can also adjust the widget’s size and opacity there.

### Where can I change the app language and font?

In development builds after v0.7.2, open **Settings → Display** (**설정 → 화면 설정** in Korean). Choose English or Korean and preview the app font before applying it. **Save and Apply** updates the language in open Quick Chat and answer windows while keeping your draft and attachments. [See the settings capture](../#screenshots)

### What if my Quick Chat model disappears from the list?

In development builds after v0.7.2, if a Codex or Gemini model goes missing after a refresh, Quick Chat lets you switch to the CLI default and keep your draft.

### Will moving the app folder remove my settings?

AI Overlay stores its settings and local databases under `%LOCALAPPDATA%\AIOverlay`. If you’ve enabled Windows startup, save that setting again after moving the app so it points to the new folder.

### Where are chat history and request stats stored?

You can turn on each feature separately in settings. Both are off by default. When enabled, the app writes the records to this PC. The official CLI handles the account sign-in.
