# Bili ultimate downloader

[Repository](https://github.com/Thursday0130/Bili-ultimate-downloader) · [Issues](https://github.com/Thursday0130/Bili-ultimate-downloader/issues) · [简体中文](README.zh-CN.md)

> A userscript for archiving Bilibili image posts, videos and articles to your own disk — before they disappear from your favorites.

![license](https://img.shields.io/badge/license-GPL--3.0--or--later-blue)
![version](https://img.shields.io/badge/version-1.0.0-informational)
![tests](https://img.shields.io/badge/tests-403%20passed-brightgreen)

<!-- Put docs/screenshot-main.png in the repo and uncomment:
![main panel](docs/screenshot-main.png) -->

## What it is

A single-file userscript for Chromium-based browsers (Chrome / Edge) with Tampermonkey or a compatible manager. It injects a download panel into Bilibili pages and archives image posts, videos, covers and articles into a local folder you choose, with a readable download record to avoid duplicates.

It is **not** an online downloader site. It does **not** upload your content or collect telemetry. Files are written only to the local folder you authorize through the browser.

## Features

### Image posts and covers

- Bilingual UI (Chinese / English). On first launch you must choose a language; you can switch later in Settings.
- A compliance notice is shown before the folder picker on first use. Click anywhere to dismiss it; only then the directory picker opens.
- Select multiple posts to queue them, or enable “click to download” and click a card.
- Detects post images, covers, reposts and text-only posts.
- Author-based folders, configurable filename templates, optional post text (merged or one txt per post).
- Opus detail pages (`/opus/<id>`) only expose “click to download”; the post is archived under the author folder.

### Videos

- Videos, collections, favorites, Watch Later and uploader pages.
- Multi-part videos: the first time a queue encounters one, it pauses and asks once (all parts / first part only). The choice applies to the rest of that queue; other queues are unaffected. The tab title flashes ⚠ while waiting.
- Resumable downloads, Range chunks, multi-audio selection, quality/codec fallback.
- Optional WASM muxing (ffmpeg.wasm) to merge audio/video into MP4.
- A reusable video download tab to reduce impact on the current page.

### Articles

- Article search results are handled like image posts.
- “Save as HTML”: keeps the article body only, downloads images into a sibling `_assets` folder, and rewrites them to relative paths. All hyperlinks in the body lose their `href` so an offline copy cannot navigate away.
- With HTML mode off, images and text are downloaded like a normal image post.

### Queues and rate control

- Multiple queue windows with pause/resume, stop, clear, retry failed tasks and minimize-to-ball.
- Global concurrent-queue limit; excess queues wait, and “Queue relay” can auto-start them in creation order.
- Restricted pages (Watch Later, favorites, video/article search) allow one topic queue per page context; other pages are unaffected but still share the global limit.
- Configurable task interval, concurrency, chunk concurrency and retries.

### Records and deduplication

- Download records live in `bili-dl-status.json` in the bound folder (plus an IndexedDB mirror).
- Download marks, author stats, “skip downloaded” and duplicate prompts all use these records.
- Export/import the status JSON to migrate between devices.
- No per-user or per-topic Markdown logs; old Markdown logs are read-only and never override the JSON records.

## Supported pages

| Page | Capability |
| --- | --- |
| `space.bilibili.com/*` | Dynamics, uploads, collections, articles |
| `www.bilibili.com/video/*` | Single video, multi-part, multi-audio |
| `www.bilibili.com/list/*`, `medialist/play/*` | Collections / playlists |
| `www.bilibili.com/opus/*` | Opus detail (click-to-download only) |
| `www.bilibili.com/watchlater/*` | Watch Later (select to queue, archived by topic) |
| `www.bilibili.com/` | Home feed |
| `search.bilibili.com/*` | Video / article / general search |
| `www.bilibili.com/search/*` | Site search |

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) (or a compatible manager) in Chrome / Edge.
2. Download `bili-ultimate-downloader.user.js` from [GitHub Releases](https://github.com/Thursday0130/Bili-ultimate-downloader/releases/latest) and confirm installation.
3. On first use choose the UI language; before the folder picker a compliance notice appears. Click anywhere to dismiss it, then pick and authorize a local folder.

> Requires the File System Access API: Chromium 110+ only (Chrome / Edge and compatible browsers). Firefox and Safari are not supported.

## Quick start

1. Open any supported page; the panel appears on the right (or as a floating ball).
2. Bind a local folder first. Until then, everything except “Storage location” is locked.
3. Two modes:
   - **Select mode**: tick cards and use “Add to queue”.
   - **Click mode**: click the download button on a card to download that item immediately.
4. Open the queue window and press ▶. Adjust concurrency, quality and filename templates in Settings.

## Data and privacy

- Settings are stored in the userscript manager (GM storage), isolated by namespace.
- Download records: `bili-dl-status.json` in the bound folder + IndexedDB mirror. Nothing is uploaded.
- Permissions: `GM_xmlhttpRequest` (Bilibili API/CDN), `GM_download` (browser download fallback), `GM_*Value` (settings/cross-tab), `unsafeWindow` (read page data).
- No account password, no cookie upload, no third-party analytics.

## Known limitations

- Bilibili page/API changes may break features temporarily; the script tries to fall back but does not promise instant fixes.
- Only Chromium File System Access is supported; without it, files cannot be written directly.
- Charging/paid/region-restricted content follows your account permissions; the script does not bypass platform restrictions.
- Muxing depends on ffmpeg.wasm (fixed version loaded from jsDelivr); first use needs network and some memory.
- Queues and records live in page memory + local storage; two tabs downloading the same item may occasionally duplicate one download.

## Development and tests

```bash
node --check "Bili ultimate downloader V1.0.0.user.js"
node selftest.cjs
```

- `Bili ultimate downloader V1.0.0.user.js`: release source (single file, no build step).
- `selftest.cjs`: offline regression tests (Node, DOM/GM stubs), 403 checks.
- See `OPEN_SOURCE_CHECKLIST.md` for release tasks.

Issues and PRs are welcome. Please run the checks above before submitting. Do not post cookies, tokens, real download records or unredacted local paths in issues.

## License and disclaimer

- License: GPL-3.0-or-later (see `LICENSE`).
- Public identity / contact: `Thursday_0130@outlook.com`.
- Not affiliated with Bilibili; names and trademarks belong to their owners.
- For personal study and backup only. Respect Bilibili’s terms, copyright law and content licenses. Do not use it for mass redistribution or commercial purposes.
- Use at your own risk.

