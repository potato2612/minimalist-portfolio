# Project memory

## Product intent & audience

- 极简个人作品集单页（纯前端，无后端/数据库），目标是部署到 GitHub Pages。
- 受众：展示个人项目的访客；站主 potato2612 是大一新生，正在学习 Vibe Coding。
- 项目卡片区现有 3 个项目：
  1. “寒假学习打卡网页”（纯前端打卡工具，本地保存、连续打卡统计）→ https://winter-break-study-t-6k7h.bolt.host
  2. “每日学习复盘助手”（接入 DeepSeek / OpenAI 兼容 API 的纯前端复盘工具，本地保存历史）→ https://daily-study-review-a-h6h2.bolt.host
  3. “更多项目制作中…”占位卡。
- 底部联系区含 GitHub 链接 https://github.com/potato2612 与版权行。
- 代码结构简单清晰，内容集中在单文件，便于增删项目与修改文字。

## Brand personality & voice

- 简洁、克制、现代；中文界面文案，语气友好直白。
- 定位：学生个人品牌，突出“正在学习”的成长感。

## Visual design & UX direction

- 深色现代极简风格，清爽绿色作为强调色。
- 顶部：图标 + 大标题 potato2612 + 副标题“大一新生 | 正在学习 Vibe Coding”。
- 卡片式项目区：桌面并排网格，手机竖排；“查看项目”为统一卡片按钮。
- 偏好：留白充足、层次清晰的单栏滚动布局；避免花哨装饰；改版时保持现有风格与布局，只做增量修改。

## Decisions, constraints & rationale

- 纯前端约束：无后端、无数据库，保证 GitHub Pages 可直接部署；项目也均为 Bolt 部署的纯前端工具。
- 外部“查看项目”链接统一使用 `<a target="_blank" rel="noopener noreferrer">`。
- 占位卡“更多项目制作中…”保留在末尾，避免页面过空；新增项目插入其之前，不改动已有卡片与 GitHub 链接。
- 每次修改后需确认构建通过。

## Open questions & assumptions

- 是否会持续新增项目卡片（当前结构已便于扩展）。
- “每日学习复盘助手”的 API 接入方式（密钥管理）尚无更多细节，假设纯前端本地调用。