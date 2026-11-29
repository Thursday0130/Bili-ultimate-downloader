# Bili ultimate downloader

B 站图文动态、视频、封面与专栏的本地归档用户脚本，运行于 Chromium / Edge + Tampermonkey（或兼容管理器）。

## 安装

1. 安装 [Tampermonkey](https://www.tampermonkey.net/)。
2. 下载并安装 [最新版脚本](https://github.com/Thursday0130/Bili-ultimate-downloader/releases/latest/download/bili-ultimate-downloader.user.js)。
3. 打开 B 站页面，选择界面语言，阅读合规声明，并绑定/授权本地文件夹。

要求 Chromium 110+（File System Access API）；Firefox / Safari 不支持。

## 功能

- 图文动态、视频、封面、合集、收藏夹、稍后再看、视频与综合搜索归档。
- 勾选批量入队或点击立即下载；多队列、暂停/继续、失败重试、并行队列接力。
- 视频断点续传、多音轨、清晰度/编码回退、可选 WASM 混流。
- 专栏 HTML + 本地图片资产；下载记录去重、导入/导出。
- 中英双语界面。

## 权限与隐私

脚本只把文件写入你通过浏览器授权的本地目录；不上传内容、不收集遥测。使用 `GM_xmlhttpRequest` 请求 B 站接口/CDN，`GM_download` 作为浏览器下载兜底，`GM_*Value` 保存设置与记录，`unsafeWindow` 读取页面数据。

## 更新与问题

- 更新地址：<https://github.com/Thursday0130/Bili-ultimate-downloader/releases/latest>
- 问题反馈：<https://github.com/Thursday0130/Bili-ultimate-downloader/issues>

## 许可证与免责声明

GPL-3.0-or-later，见 [LICENSE](LICENSE)。混流使用从 jsDelivr 加载的 ffmpeg.wasm（固定版本），其许可证归上游项目所有。

本项目与哔哩哔哩无关联；仅供个人学习与备份。请遵守 B 站用户协议、版权法与内容作者许可，不要用于批量传播或商业用途。使用风险由使用者自行承担。
