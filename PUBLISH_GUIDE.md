# 发布状态与后续操作

## 已完成

- GitHub 仓库：<https://github.com/Thursday0130/Bili-ultimate-downloader>
- 分支：`main`
- 标签：`v1.0.0`
- Release：<https://github.com/Thursday0130/Bili-ultimate-downloader/releases/tag/v1.0.0>
- 稳定下载地址：
  <https://github.com/Thursday0130/Bili-ultimate-downloader/releases/latest/download/bili-ultimate-downloader.user.js>
- GitHub Actions `ci`：Node 20 / 22 均通过。

## 仓库设置

- 默认分支：`main`
- Homepage：已指向仓库
- Topics：`bilibili` `userscript` `tampermonkey` `archiver` `javascript` `download-manager`
- 私密漏洞报告：已启用
- Issue 模板与 CI 已生效

## 发布后验证

- [x] Release 资源可下载，文件名 `bili-ultimate-downloader.user.js`
- [x] 下载文件与本地最终脚本 SHA-256 一致
- [ ] 在干净浏览器配置中安装，确认语言弹窗、合规声明、目录绑定
- [ ] 打开 `search.bilibili.com/all?keyword=…`，确认视频卡片与 `/video` 一致
- [ ] 创建两个队列，确认并行超限提示、点击展开上限设置、恢复后提示消失
- [ ] 确认 About 的 Homepage 与 Issues 可用

## 后续发版

1. 修改脚本与 `SCRIPT_VERSION`。
2. 更新 `CHANGELOG.md` / `RELEASE_NOTES.md`。
3. 跑 `node --check "Bili ultimate downloader V1.0.0.user.js"` 与 `node selftest.cjs`。
4. 提交并打新 tag（如 `v1.0.1`）。
5. 在 GitHub Release 上传新资源，**资源名保持** `bili-ultimate-downloader.user.js`，这样 `@updateURL` / `@downloadURL` 不需要改。

## 不要上传

- `pre-release/` 里的历史脚本与草稿。
- 任何 Cookie、Token、真实 UID、下载记录、个人绝对路径。
- `.harness/`、测试临时输出、日志。
