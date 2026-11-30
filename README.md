# Bili ultimate downloader

[GitHub 仓库](https://github.com/Thursday0130/Bili-ultimate-downloader) · [Issues](https://github.com/Thursday0130/Bili-ultimate-downloader/issues) · [English](README.en.md)

> 面向 B 站图文动态、视频与专栏的本地归档用户脚本：把喜欢的内容真正保存到自己的硬盘，而不是留在收藏夹里等它消失。

![license](https://img.shields.io/badge/license-GPL--3.0--or--later-blue)
![version](https://img.shields.io/badge/version-1.0.0-informational)

## 这是什么

一个运行在 Chromium / Edge 浏览器里的 Tampermonkey（或兼容管理器）用户脚本。它在 B 站页面注入一个下载面板，把图文动态、视频、封面、专栏归档到你选择的本地文件夹，并维护一份可读的下载记录，尽量避免重复下载。

**不是**在线解析站，**不上传**你的内容，**不收集**遥测数据；所有文件写入你通过浏览器授权的本地目录。

## 功能

### 图文动态与封面

- 中英双语界面：首次启动先选择语言（不可跳过），之后可在设置中随时切换。
- 首次选择本地文件夹前显示合规声明；点击任意位置关闭后才会打开目录选择器。
- 勾选多条动态批量入队，或开启「点击立即下载」逐条点击。
- 自动识别动态图片、封面、转发内容与纯文字动态。
- 支持按作者归档、可配置文件名模板、动态文字单独保存（合并或每条一个 txt）。
- 图文动态详情页（`/opus/<id>`）只保留「点击立即下载」，点击正文即可按作者归档。

### 视频

- 视频、合集、收藏夹、稍后再看、UP 主投稿批量下载。
- 多分P视频：队列运行中第一次遇到时暂停询问一次（全部分P / 仅第1P），选择对该队列后续生效；等待选择时标签页标题闪烁 ⚠。
- 断点续传、Range 分片、多音轨选择、清晰度/编码回退。
- 可选 WASM 混流（ffmpeg.wasm）把音视频合并为 MP4；不需要混流时直接保留分离流。
- 视频下载标签页协议：复用单个标签页逐条下载，降低对当前页面的影响。

### 专栏

- 专栏搜索与图文动态统一处理。
- 「保存为 HTML」：只保留正文主体，图片下载到同名 `_assets` 文件夹并用相对路径引用；正文外链去掉 `href`，离线打开不会误跳转。
- 关闭 HTML 模式时按图文动态下载图片和文字，不影响全局「保存动态文字」开关。

### 队列与反风控

- 多个下载队列窗口，支持暂停/继续、停止、清空、失败重试、最小化为悬浮球。
- 全局并行队列上限；超出上限的队列进入等待，可由「下载队列接力」按发起顺序自动开始。
- 受限页面（稍后再看、收藏夹、视频/专栏搜索）同一页面上下文只允许一个专题队列，跨页面互不影响。
- 任务间隔、并发、分片并发、请求重试可配置。

### 记录与去重

- 下载记录只维护绑定目录根下的 `bili-dl-status.json`（以及浏览器 IndexedDB 镜像）。
- 已下载标记、绿圈统计、跳过已下载、重复文件确认都基于记录。
- 支持导出/导入状态 JSON，换设备时可迁移。
- 不再写按用户/按专题的 Markdown 日志；旧日志只读，不会覆盖新记录。

## 支持页面

| 页面 | 能力 |
| --- | --- |
| `space.bilibili.com/*` | 动态、投稿、合集、专栏 |
| `www.bilibili.com/video/*` | 单个视频、多分P、多音轨 |
| `www.bilibili.com/list/*`、`medialist/play/*` | 合集/播放列表 |
| `www.bilibili.com/opus/*` | 图文动态详情（仅点击立即下载） |
| `www.bilibili.com/watchlater/*` | 稍后再看（勾选入队，按专题归档） |
| `www.bilibili.com/` | 首页推荐流 |
| `search.bilibili.com/*` | 视频/专栏/综合搜索 |
| `www.bilibili.com/search/*` | 站内搜索 |

## 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/)（Edge 也可用 Tampermonkey 或兼容管理器）。
2. 从 [GitHub Releases](https://github.com/Thursday0130/Bili-ultimate-downloader/releases/latest) 下载 `bili-ultimate-downloader.user.js`，确认安装。
3. 首次使用先选择界面语言；点击面板里的「选择文件夹」前会显示合规声明，点击任意位置关闭后再授权读写。

> 需要 File System Access API：仅 Chromium 110+（Chrome / Edge / 同内核浏览器）；Firefox / Safari 不支持。

## 快速开始

1. 打开任意支持页面，右侧出现下载面板（或悬浮球）。
2. 先绑定一个本地文件夹；未绑定时除「文件存放位置」外的操作会被锁定。
3. 两种模式：
   - **勾选模式**：点卡片左上角对勾，底部栏「入队下载」。
   - **点击模式**：点卡片上的下载按钮，立即下载这一条。
4. 队列窗口出现后点 ▶ 开始；可在设置里调整并发、清晰度、文件名模板等。

## 设置与数据

- 设置保存在脚本管理器（GM 存储）中，按 namespace 隔离。
- 下载记录：`bili-dl-status.json`（绑定目录根）+ IndexedDB 镜像；不上传。
- 权限：`GM_xmlhttpRequest`（请求 B 站接口/CDN）、`GM_download`（浏览器下载兜底）、`GM_*Value`（设置/跨标签页）、`unsafeWindow`（读取页面数据）。
- 无账号密码、无 Cookie 上传、无第三方统计。

## 已知限制

- B 站页面/接口改版可能导致临时失效；脚本会尽量回退，但不承诺即时修复。
- 仅支持 Chromium 的 File System Access；无该 API 时无法直接写本地目录。
- 充电/付费/地区限制内容按账号实际权限处理，不绕过平台限制。
- 混流依赖 ffmpeg.wasm（从 jsDelivr 加载固定版本），首次使用需要网络与一定内存。
- 队列、记录都在页面内存 + 本地存储中；多标签页同时操作同一条内容可能重复下载一次。

## 截图

截图统一存放在 [docs/screenshots](docs/screenshots/)。将主面板、队列等截图放入该目录后，可在此引用：

```markdown
![主面板](docs/screenshots/main.png)
```

## 开发

```bash
node --check "JS/Bili ultimate downloader V1.0.0.user.js"
```

- `JS/Bili ultimate downloader V1.0.0.user.js`：发布源文件（单文件，无构建步骤）。

欢迎 Issue / PR；提交前请先跑上面的检查。请勿在 Issue 中贴 Cookie、Token、真实下载记录或未脱敏的本地路径。

## 许可证与免责声明

- 许可证：GPL-3.0-or-later（见 `LICENSE`）。
- 公开身份与联系方式：`Thursday_0130@outlook.com`。
- 本项目与哔哩哔哩（Bilibili）无关联，未获得官方授权；名称/商标归其权利人所有。
- 仅用于个人学习与备份；请遵守 B 站用户协议、版权法与内容作者的许可，不要用于批量传播或商业用途。
- 使用本工具产生的任何后果由使用者自行承担。


