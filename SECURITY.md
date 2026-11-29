# 安全策略

## 报告问题

请不要在公开 Issue 中贴出可利用细节、Cookie/Token、真实下载记录或未脱敏路径。  
优先通过仓库的私密安全渠道（GitHub Security Advisories）报告；如未开启，请先开一个不含敏感细节的 Issue，说明“需要私密渠道”。

> 维护者联系邮箱：`Thursday_0130@outlook.com`（或仓库 Security Advisories）。

## 支持范围

- 只维护最新发布版本（当前 `V1.0.0`）。
- 旧版本的修复会尽量合并，但不承诺为每个旧版本单独发版。

## 已知安全边界

- 脚本需要 `unsafeWindow` 读取页面数据，并通过 `GM_xmlhttpRequest` 请求 B 站接口/CDN。
- 保存的专栏 HTML 会过滤脚本/事件属性并移除正文外链；但 HTML 仍来自第三方页面，打开前请确认来源。
- 可选 WASM 混流会从固定版本的 jsDelivr 加载 ffmpeg.wasm；供应链风险由上游与 CDN 决定。
- 脚本不会上传 Cookie、账号信息或下载内容；所有数据保存在本地。

## 不在范围内

- B 站平台自身漏洞、账号封禁/风控、版权投诉。
- 用户自行修改脚本或使用第三方修改版导致的问题。

