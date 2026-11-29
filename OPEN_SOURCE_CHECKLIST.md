# 开源发布检查清单

> 对应版本：`V1.0.0` · 公开身份/联系方式：`Thursday_0130@outlook.com` · 许可证：GPL-3.0-or-later
> 发布目录：仓库根目录 `final/`

## 一、已经确定并落实

- [x] 许可证：GPL-3.0-or-later；`LICENSE` 已放入发布目录。
- [x] 公开身份：所有公开文件的作者/联系方式统一为 `Thursday_0130@outlook.com`；版权名 `2026 Thursday_0130`。
- [x] 项目名/脚本名：统一为 `Bili ultimate downloader`。
- [x] 版本：脚本元数据、`SCRIPT_VERSION`、文档、文件名统一为 `V1.0.0`。
- [x] 更新地址：已填写 `https://github.com/Thursday0130/Bili-ultimate-downloader` 及 Releases 稳定资源地址。
- [x] ffmpeg：保持固定版本 `@ffmpeg/ffmpeg@0.12.4` + `@ffmpeg/core@0.12.4`（jsDelivr）。
- [x] 浏览器：仅支持 Chromium 110+（File System Access）；启动时检测。
- [x] 合规声明：首次授权本地文件夹前弹出，点击任意位置关闭。
- [x] 双语：首次启动先选择中文/English（不可跳过），设置中可切换；发布文件为 `Bili ultimate downloader V1.0.0.user.js`。
- [x] 测试脚手架：已放入 `selftest.cjs`，UID/用户 URL 已替换为超出 B 站范围的合成值（如 `900000000000001`）。
- [x] 英文 README：`README.en.md`。
- [x] 注释清理：删除装饰性分节横幅、迭代历史/过时注释；保留许可证头、JSDoc 与兼容性说明。
- [x] 专栏 HTML：标签/属性白名单；懒加载图片优先 `data-src`，先取图后过滤。

## 二、仍需你决定/提供

1. ~~仓库地址~~：已确定 `https://github.com/Thursday0130/Bili-ultimate-downloader`，元数据与 README 已填写。
2. **发布渠道**：GitHub Releases / GreasyFork / OpenUserJS，是否三者同步。
3. **截图与演示素材**：主面板、队列、多分P、专栏 HTML、设置页；需要真实但脱敏的演示数据。
4. **ffmpeg 上游许可证**：确认 `@ffmpeg/core@0.12.4` 发行包实际许可证，更新 `THIRD_PARTY_NOTICES.md`。
5. **法务措辞**：README/首次声明的免责声明是否需要法务审阅。
6. **仓库清理**：旧版本脚本、个人草稿、审计脚本是否只留在本地/Releases。

## 三、JS 文件之外：开源发布前工作清单


### 1. 仓库与法律

- [ ] 建 GitHub 仓库（public），确定默认分支（`main`）与仓库描述/ topics。
- [ ] 清理仓库内容：只保留最新 `V1.0.0` 源文件、`selftest.cjs`、文档与必要素材；
      旧版本/旧快照移到 `legacy/` 或 Releases，个人草稿/审计脚本（`.audit-*`、`.clean-*`、`.harness/`）不要提交。
- [ ] 匿名化测试夹具（已完成初版）：`selftest.cjs` 已把用户 UID/URL 换成合成值；发布前再全局搜索真实账号/路径。
- [x] 放入 `LICENSE`（GPL-3.0 全文）。
- [ ] `NOTICE` / `THIRD_PARTY_NOTICES.md`：ffmpeg.wasm、@ffmpeg/core、任何图标/字体的许可证与来源。
- [ ] `SECURITY.md`：漏洞报告方式、支持版本、响应时间；明确不要公开贴敏感日志。
- [ ] `CONTRIBUTING.md`：如何跑测试、代码风格、PR 流程、禁止提交个人下载记录/ Cookie。
- [ ] `CODE_OF_CONDUCT.md`（可选，GitHub 模板即可）。
- [ ] `.gitignore`：忽略 `.harness/`、`node_modules/`、`*.log`、本地测试产物、个人下载目录。
- [ ] 确认仓库中不包含：个人邮箱（如不公开）、B 站 Cookie/Token、个人下载记录、测试用真实 UID 对应隐私数据。

### 2. 文档与展示

- [ ] `README.md`：可用 `GITHUB_README.md` 作为底稿，补仓库 URL、badge、截图/GIF。
- [ ] `CHANGELOG.md`：整理 V1.0.0 的用户可见变化；后续每次 Release 更新。
- [ ] 截图/GIF：主面板、勾选模式、队列窗口、专栏 HTML、多分P弹窗、设置页。
- [ ] 一段 30–60 秒的无声演示 GIF（README 首屏）+ 5 分钟宣传片（脚本已给）。
- [ ] FAQ：安装失败、按钮灰色、没有“保存位置”、视频无 DASH、FFmpeg 加载失败、B 站改版。
- [ ] 权限与隐私说明页（可放 README 一节）：每个 `@connect`、每个 GM API 的用途。
- [ ] 英文摘要（README 顶部 5–8 行），方便非中文用户判断是否适用。

### 3. 发布与分发

- [ ] 生成 Release：`Bili ultimate downloader V1.0.0.user.js` + `LICENSE` + `CHANGELOG`。
- [ ] 文件头补 `@homepageURL` / `@updateURL` / `@downloadURL`（发布 URL 确定后）。
- [ ] 发布到 GreasyFork / OpenUserJS（如选择）：同步描述、许可证、截图、权限说明。
- [ ] 版本 tag（如 `v1.0.0`），Release notes 与 CHANGELOG 一致。
- [ ] 老版本升级说明：从开发版升级时数据与目录如何保留。
- [ ] 回滚方案：保留上一版 `.user.js` 下载链接。

### 4. 质量与 CI

- [ ] GitHub Actions：`node --check` + `node selftest.cjs`（Node 20/22 矩阵）。
- [ ] 可选：userscript 元数据 lint（`@match` 重复、`@grant` 未使用、`@connect` 通配符审查）。
- [ ] 每次 PR 必跑测试；发布前手动跑真实浏览器 smoke test。
- [ ] 依赖审计：记录 ffmpeg.wasm 版本与哈希；定期检查上游安全公告。
- [ ] 大文件/长路径/Windows 保留名/磁盘满/权限撤销的异常路径测试。

### 5. 社区与运营

- [ ] Issue 模板（Bug / Feature / 安装问题），要求附：浏览器版本、脚本管理器版本、复现步骤、控制台日志（脱敏）。
- [ ] Discussions 或 FAQ 区。
- [ ] 安全/隐私政策链接放在 README 显眼位置。
- [ ] 更新节奏与维护者说明（bus factor）：至少写清“B 站改版可能随时失效，不承诺即时修复”。
- [ ] 如需赞助/捐赠，单独说明且不影响功能（可选）。

### 6. 宣传视频（5 分钟）

- [ ] 按 `PROMO_VIDEO_SCRIPT.md` 录屏：主面板、勾选/点击、队列、多分P、专栏 HTML、记录/去重。
- [ ] 准备演示账号/演示数据，避免暴露真实 UID、收藏夹内容、Cookie。
- [ ] 字幕（中文，必要时英文）、BGM 版权确认、封面图。
- [ ] 视频简介里放仓库/安装链接与免责声明。




