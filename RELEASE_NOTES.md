# Release v8.2.4

## 修复与新增功能 (What's New)

- **🔑 全面兼容 Google AI Studio 新版 `AQ.` + 旧版 `AIza` Gemini API Key**：
  - **修复 `Agent Platform API has not been used` 报错**：Google AI Studio 新签发的免费密钥已切换为 `AQ.` 开头；本次升级将 `AQ.` 与 `AIza` 统一优先路由至免费 Developer API（`generativelanguage.googleapis.com`，携带 `x-goog-api-key` 请求头），仅对真正属于企业 Vertex AI Express 的密钥自动回退 `aiplatform.googleapis.com`，不再把免费新版 `AQ.` Key 错发到企业云接口。
  - **新版密钥智能识别与批量导入**：侧边栏粘贴框、全局设置单条/批量添加栏与 `📥 导入`（`.txt` / `.csv` / `.env` / `.json` / 表格复制）全面支持精准提取 `AQ.[A-Za-z0-9._-]{20,}` 与 `AIza...`，同时自动保留同行的备注/邮箱名称，并在所有错误日志中对 `AQ.` 密钥自动打码脱敏。
- **🙈 ElevenLabs 默认隐藏「仅 1 个 API Key」的声音**：
  - 在账号池包含 2 个及以上已汇总账号时，主声音下拉框与「🎭 多选声音批量生成」列表默认过滤掉 `可用 API ≤ 1` 的零散声音，仅展示多账号共享声音；状态栏同步显示 `已隐藏 N 个单 API 声音`。
  - 声音区配备默认勾选的 `🙈 隐藏仅 1 API 的声音` 开关（随时可取消勾选查看单号声音或执行 `🔁 同步音色`，且不影响 `🧹 清理声音` 弹窗）；单号或尚未完成 2 个号汇总时自动暂不隐藏，避免下拉框变空。
