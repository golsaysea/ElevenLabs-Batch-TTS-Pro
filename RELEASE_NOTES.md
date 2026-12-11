# Release v8.2.2

## 新增与优化功能 (What's New)

- **🗂️ 全局设置「🔑 API 密钥管理」新增 ElevenLabs / Gemini 双分类标签**：
  - 在 ⚙️ 全局设置 -> 🔑 API 密钥管理 顶部新增 **🎙️ ElevenLabs (N)** 与 **✨ Gemini (M)** 两个分类标签页，实时显示各自密钥数量；当在 Gemini 引擎下打开设置时会自动定位到 ✨ Gemini 标签页。
  - **✨ Gemini 分类标签完整支持**：单条添加或一次粘贴多个 Gemini Key、从 .txt/.csv/.env/.json 文件批量导入（点击右上角 📥 导入）、搜索备注/尾号（忽略空格）、点击备注改名、一键 **顺序重命名**（Gemini 1、Gemini 2...）、单条或 **🧪 批量测试** 可用性、清空/删除，以及按当前分类导出 ElevenLabs_Keys.csv / Gemini_Keys.csv；与左侧 Gemini 面板实时双向同步，并自动纳入 Config.json 完整备份与恢复。