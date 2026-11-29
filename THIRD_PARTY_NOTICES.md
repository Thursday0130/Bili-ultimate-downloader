# 第三方 notices

本项目通过 CDN 在运行时加载以下组件（不随仓库分发）：

| 组件 | 版本 | 用途 | 上游许可证（需在发布前最终确认） |
| --- | --- | --- | --- |
| `@ffmpeg/ffmpeg` | 0.12.4 | WASM 混流的 JS 包装 | MIT |
| `@ffmpeg/core` | 0.12.4 | FFmpeg WASM 核心（`ffmpeg-core.js` / `.wasm`） | 以发行包自带 LICENSE 为准；FFmpeg 本体通常为 LGPL-2.1-or-later，若构建启用 GPL 组件则为 GPL |
| `814.ffmpeg.js` | 0.12.4 | ffmpeg worker | 同上 |

来源：
- https://www.npmjs.com/package/@ffmpeg/ffmpeg
- https://www.npmjs.com/package/@ffmpeg/core
- https://ffmpeg.org/legal.html

发布前请：
1. 打开 `@ffmpeg/core@0.12.4` 包内 `LICENSE`/`README`，确认实际许可证；
2. 若为 LGPL/GPL，补全相应声明与源码获取方式；
3. 记录固定版本的 SHA-256，考虑自托管或完整性校验。

## 商标

“哔哩哔哩 / Bilibili / B站”等名称与商标归其权利人所有。本项目与哔哩哔哩无关联，未获得官方授权；仅用于个人学习与备份。
