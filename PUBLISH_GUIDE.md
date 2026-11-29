# 发布前操作清单

本目录已经是可上传的 GitHub 仓库内容，并已完成本地 Git 初始化：

- 分支：`main`
- 提交：`3397012 release: V1.0.0`
- 标签：`v1.0.0`
- 远端：`https://github.com/Thursday0130/Bili-ultimate-downloader.git`

当前网络访问 GitHub 被重置，且本机没有可用的 GitHub 凭据，因此无法替你完成 `push` 和网页 Release。请在 GitHub 网页或已登录的 Git 客户端完成下面两步。

## 1. 创建仓库

- 仓库名：`Bili-ultimate-downloader`
- 可见性：Public
- 默认分支：`main`
- 描述：`Bilibili image/video/cover archiver userscript for Chromium (File System Access API).`
- Topics：`bilibili` `userscript` `tampermonkey` `archiver` `javascript`

## 2. 推送本地仓库

```bash
cd "D:\Files\Codex projects\bili DL\final"
git push -u origin main
git push origin v1.0.0
```

如果推送时提示认证，请使用 GitHub 的 Personal Access Token 或已登录的凭据管理器。

## 3. 发布 Release

- Tag：`v1.0.0`
- Title：`V1.0.0`
- 说明：复制 `RELEASE_NOTES.md`
- 附件：上传 `Bili ultimate downloader V1.0.0.user.js`，并把 Release 资源重命名为：

  `bili-ultimate-downloader.user.js`

这一步很重要：脚本里的 `@updateURL` / `@downloadURL` 指向：

`https://github.com/Thursday0130/Bili-ultimate-downloader/releases/latest/download/bili-ultimate-downloader.user.js`

## 4. 仓库设置

- Settings → Pages：不需要。
- Settings → Security → Advisories：启用私密漏洞报告。
- Settings → Actions：允许 workflow 运行；CI 会执行 `node --check` 与 `node selftest.cjs`。
- 建议在 About 中填写仓库描述、Topics 和 Releases 链接。

## 5. 发布前最后验证

- [ ] GitHub Actions 两个 Node 版本均通过。
- [ ] 下载 Release 资源，确认文件名是 `bili-ultimate-downloader.user.js`。
- [ ] 在干净浏览器配置中安装，确认语言弹窗、合规声明、目录绑定。
- [ ] 打开 `search.bilibili.com/all?keyword=…`，确认视频卡片与 `/video` 一致。
- [ ] 创建两个队列，确认并行超限提示、点击展开上限设置、恢复后提示消失。
- [ ] 确认 About 的 Homepage 为仓库地址，Issues 可用。

## 6. 不要上传

- `pre-release/` 里的历史脚本与草稿。
- 任何 Cookie、Token、真实 UID、下载记录、个人绝对路径。
- `.harness/`、测试临时输出、日志。
