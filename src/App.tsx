import { Code2, ExternalLink, Github, Sparkles } from 'lucide-react';

const projects = [
  {
    title: '寒假学习打卡网页',
    description: '纯前端学习打卡工具，支持本地保存、连续打卡统计和记录管理。',
    link: 'https://winter-break-study-t-6k7h.bolt.host',
  },
  {
    title: '每日学习复盘助手',
    description: '接入 DeepSeek / OpenAI 兼容 API 的纯前端学习复盘工具，支持本地保存历史记录。',
    link: 'https://daily-study-review-a-h6h2.bolt.host',
  },
];

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 antialiased">
      {/* 背景光晕 */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[40rem] max-w-full rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-teal-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-3xl flex-col px-6 sm:px-8">
        {/* 顶部 Hero */}
        <header className="flex flex-col items-center pt-24 pb-20 text-center sm:pt-32">
          <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-900 shadow-lg shadow-emerald-500/5 transition-colors duration-300 hover:border-emerald-500/40">
            <Code2 className="h-9 w-9 text-emerald-400" strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            potato2612
          </h1>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-neutral-400 sm:text-base">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            大一新生 | 正在学习 Vibe Coding
          </p>
        </header>

        {/* 项目卡片区 */}
        <main className="flex-1">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
            项目
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-700 hover:bg-neutral-900"
              >
                <h3 className="text-lg font-medium text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-200 transition-colors duration-200 hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  查看项目
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </article>
            ))}

            {/* 占位卡片，保持视觉平衡 */}
            <div className="hidden items-center justify-center rounded-2xl border border-dashed border-neutral-800 p-6 sm:flex">
              <p className="text-sm text-neutral-600">更多项目制作中…</p>
            </div>
          </div>
        </main>

        {/* 底部联系区 */}
        <footer className="mt-24 border-t border-neutral-800/80 py-10">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="text-center sm:text-left">
              <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
                联系我
              </h2>
              <p className="mt-2 text-sm text-neutral-400">欢迎交流，一起学习进步。</p>
            </div>
            <a
              href="https://github.com/potato2612"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-300 transition-colors duration-200 hover:border-emerald-500/50 hover:text-emerald-400"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
          <p className="mt-10 text-center text-xs text-neutral-600">
            © 2026 potato2612 · 用 Vibe Coding 构建
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
