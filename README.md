# Quill — Writing Assistant

A lightweight English writing assistant for Windows and Chrome. Quill offers rule-based grammar, capitalization, and common typo suggestions on-device, with an optional, manually initiated OpenRouter proofreading mode.

This is an early, independent open-source project. It is not affiliated with Grammarly, OpenAI, or OpenRouter.

## Features

- **Local suggestions:** Review common grammar errors and typos without a network request.
- **Windows app:** Copy a draft from another application, then press Ctrl+Alt+G to open it in the editor.
- **Chrome extension:** Check supported text fields as you type, or review longer drafts in the toolbar editor.
- **Optional AI review:** Bring your own OpenRouter key, and send only the draft you explicitly want reviewed.

## Quick start

### Chrome

1. Download or clone this repository and keep its folder somewhere permanent.
2. Open `chrome://extensions`, enable Developer mode, and choose **Load unpacked**.
3. Select the `Chrome` folder containing `manifest.json`.
4. Refresh a regular website and type `They is ready.` in a text area. Select the Quill badge and accept the suggested correction.

Use the toolbar popup for the standalone editor and the live-check toggle. Some complex editors and browser-managed pages are not supported.

### Windows

Requirements: Windows with .NET Framework 4.x, including its C# compiler and WPF components. From PowerShell in the repository directory, run:

```powershell
.\compile.ps1
```

Open the resulting `Quill.exe`. Copy a draft and use Ctrl+Alt+G, or paste directly. Review suggestions individually or use **Fix all**. Copy the result back to your original application.

## Development and tests

Requirements for JavaScript tests: Node.js 18 or later. No package installation is required.

```bash
node test.cjs
```

The Windows app and Chrome extension use the same rule definitions in `Chrome/rules.js`. The offline test suite checks common corrections, text that should remain unchanged, and simulated inline correction. The PowerShell build script compiles the Windows app and runs its built-in smoke test.

## Privacy and limits

Local suggestions do not transmit drafts to any server. The browser extension runs in supported HTTP(S) text fields and skips fields that appear to contain passwords or other secrets; this heuristic is not a security guarantee. Disable live checks on sensitive websites. The Windows app reads clipboard text only when requested and copies plain text.

Optional AI proofreading sends the current draft and an API key to OpenRouter after you click the review button. Do not send confidential or sensitive content. The Windows app keeps its key in memory; the Chrome extension uses session storage. The key can be forgotten manually. Third-party model availability and pricing can change: review the provider's terms before use.

Grammar suggestions are heuristic and may be inaccurate; verify changes before applying them. This first release prioritizes English and plain text, not full multilingual grammar or formatted editing.

## Contributing

Issues and pull requests are welcome. Please include a small reproducible example and an expected correction when proposing new local grammar rules. Add a regression test for behavior changes.

## License

MIT. See LICENSE.
