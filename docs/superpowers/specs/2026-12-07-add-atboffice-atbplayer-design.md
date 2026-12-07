# 设计文档：核心项目新增 ATBOffice 与 ATBPlayer

**日期**：2026-12-07

## 目标与背景

在 AIToBox 官网中英文首页的「核心项目 / Projects」板块新增 **ATBOffice** 与 **ATBPlayer**两款软件项目，使官网展示完整的产品矩阵。

## 范围边界

- **要做**：
  - 在 `src/data/projects.ts` 的 `softwareProjects` 末尾追加 `ATBOffice` 和 `ATBPlayer`。
  - 同步更新 `src/i18n/ui.ts` 中 `section.projects.desc` 的中英文副标题。
  - 更新 `tests/validate-data.mjs` 中的项目数量与字段校验断言，并验证构建输出。
- **不做**：
  - 不修改 `src/components/ProjectCard.astro` 与 `src/components/MainPage.astro` 的布局组件。
  - 不为商业闭源软件 `ATBPlayer` 添加 `github` 仓库链接。
- **避免**：
  - 避免中英文 UI 字典 key 不对称。
  - 避免给 `ATBPlayer` 误加 `github` 字段。
  - 避免遗漏测试断言更新导致校验失败。

## 约束

- 复用现有 `SoftwareProjectItem` 数据结构、双语映射及 4 标签风格。
- 改动完成后必须通过 `npm run test:data` 与 `npm run build`。

## 方案对比与选定

- **方案 A（已选定）**：保持现有 2 列网格（桌面端 3×2），仅更新数据、文案与校验测试。改动最小，且与下方「资讯与出版」「播客与视频」两个 2 列板块保持一致的卡片宽度与视觉节奏；代价是桌面端增加一行高度。
- **方案 B（未采用）**：桌面端改为 3 列网格（2×3）。布局更紧凑，但单卡偏窄且与下方 2 列板块的垂直中缝不对齐。

## 具体变更决策

1. **`src/data/projects.ts`（`softwareProjects` 末尾追加）**
   - `atb-office`：
     - `name` / `nameEn`: `'ATBOffice'`
     - `badge`: `'Open Source'` | `platform`: `'Windows / Linux / macOS'`
     - `url` & `github`: `'https://github.com/aitobox/ATBOffice'`
     - `description`: `'独立原生实现的 Office 2003 风格三件套办公软件，支持 Windows、Linux 与 macOS 多平台'`
     - `descriptionEn`: `'An independent native Office 2003-style three-piece office suite for Windows, Linux, and macOS'`
     - `tags`: `['Cross-platform', 'Office 2003', 'Native', 'Open Source']`
   - `atb-player`：
     - `name` / `nameEn`: `'ATBPlayer'`
     - `badge`: `'Commercial'` | `platform`: `'macOS / iOS'`
     - `url`: `'https://player.aitobox.com/'`（不设 `github` 字段，保持 `undefined`）
     - `description`: `'运行于 macOS 与 iOS 的万能媒体播放器，支持 AI 自动语音识别、自动多语言翻译与 SWF Flash 播放'`
     - `descriptionEn`: `'An all-in-one media player for macOS and iOS featuring AI speech recognition, automatic multi-language translation, and SWF Flash playback'`
     - `tags`: `['Media Player', 'AI Translation', 'SWF Flash', 'Commercial']`
2. **`src/i18n/ui.ts`（`section.projects.desc`）**
   - `zh`: `'桌面效率工具、跨平台办公套件、AI 创作平台与智能媒体播放器'`
   - `en`: `'Desktop productivity tools, cross-platform office suite, AI creation platforms, and smart media player'`
3. **`tests/validate-data.mjs`**
   - 将 `softwareProjects.length` 断言从 `4` 更新为 `6`。
   - 新增 `atb-office` 与 `atb-player` 的 `url`、`github`、`badge` 校验断言。

## 验证标准

- `npm run test:data` 退出码为 0，输出校验通过提示。
- `npm run build`（`astro check && astro build`）退出码为 0，无类型检查或构建错误。
- 构建产物 `dist/index.html` 与 `dist/en/index.html` 均正确包含两项新项目的标题、链接、平台及对应语言的新副标题。
