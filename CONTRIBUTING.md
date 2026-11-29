# 贡献指南

## 开发环境

- Node.js 20+（仅用于语法检查与离线回归测试；脚本本身不需要构建）。
- 任意 Chromium 内核浏览器 + Tampermonkey（真实浏览器 smoke test）。

```bash
node --check "Bili ultimate downloader V1.0.0.user.js"
node selftest.cjs
```

## 提交前

- [ ] `node --check` 通过。
- [ ] `node selftest.cjs` 全绿（当前 403 项）。
- [ ] 没有提交 Cookie、Token、真实 UID/下载记录、个人路径或测试账号截图。
- [ ] 改动涉及页面行为时，在真实浏览器里手动验证相关页面。
- [ ] 更新 `CHANGELOG.md`（用户可见变化）与相关文档。

## 代码约定

- 单文件发布；不要引入需要构建步骤的运行时依赖。
- 新增浏览器/权限/接口兼容逻辑时，在代码旁写“为什么”，不要写版本迭代历史。
- 不改变既有 GM 存储 key/namespace，避免用户升级后丢配置；必须改时提供迁移。
- 修改 HTML 生成逻辑时，默认按不可信输入处理：转义文本、过滤标签/属性。

## PR

- 一个 PR 只做一件事，说明复现步骤、影响范围、测试结果。
- 涉及 UI 的 PR 附截图/GIF；涉及网络的 PR 说明使用的接口与失败回退。
- 维护者可能要求拆分或补充测试。

