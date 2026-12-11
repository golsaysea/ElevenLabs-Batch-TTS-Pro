# Release v8.2.1

## 修复与优化 (Fixes & Improvements)

- **🔧 修复 Google Chrome 中微软 Edge 语音连接失败问题**：
  - 新增静态声明式规则文件 `edge-dnr-rules.json`（`declarative_net_request.rule_resources`）并补充 `declarativeNetRequestWithHostAccess` 与 `*://speech.platform.bing.com/*` 权限，插件启动瞬间即由浏览器底层自动为 `speech.platform.bing.com` 注入合规 `User-Agent` 与 `Origin` 请求头，不再依赖后台 Service Worker 唤醒时机，同时移除容易被 Chrome 拦截的 `Cookie` 头部修改项。
  - 在 `tts-providers.js` 中改为直接调用 `chrome.declarativeNetRequest.updateSessionRules` 并新增权限自检：若覆盖文件后尚未在 `chrome://extensions/` 点击「🔄 刷新」导致新权限未生效，会给出明确中文指引提示，避免静默 403 报错；同时针对网络/代理拦截 `wss://speech.platform.bing.com` 提供细化诊断提示。
- 包含 `v8.2.0` 全部特性：主界面三引擎切换（ElevenLabs / ✨ Google Gemini Key / 🌐 微软 Edge 免费神经语音）、可选同步导出 `.srt` 字幕（默认关闭）、多选声音分文件夹批量生成与延续序号。
