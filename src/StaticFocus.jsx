// 非 ning / 未登录访客看到的静态「专注」页。仅站主 ning 能看到完整官网导航。
export default function StaticFocus({ authed, onLogin }) {
  return (
    <main className="min-h-screen w-full bg-blush text-ink font-sans overflow-x-hidden flex items-center justify-center px-6">
      <div className="pointer-events-none fixed -top-20 -right-24 h-72 w-72 bg-sky/50 blur-3xl animate-blob" />
      <div className="pointer-events-none fixed bottom-0 -left-24 h-80 w-80 bg-lilac/50 blur-3xl animate-blob" />

      <div className="relative text-center max-w-md">
        <div className="mx-auto mb-8 flex items-center justify-center gap-2.5 font-display text-2xl">
          <span className="inline-block h-5 w-5 rounded-md bg-lilac border-2 border-ink" />
          focus.beer
        </div>

        <h1 className="font-display text-[clamp(2.4rem,8vw,4rem)] font-bold leading-[1.02] tracking-tight -rotate-1">
          一处安静的
          <br />
          <span className="relative inline-block">
            <span className="relative z-10">造物空间</span>
            <span className="absolute inset-x-0 bottom-1 h-3.5 bg-amber -z-0 -skew-y-2" />
          </span>
        </h1>

        <p className="mt-7 text-ink/70 leading-relaxed">
          ning 的个人 AI 项目集。 完整导航仅站主可见，你可以登录你的账号继续使用各款应用。
        </p>

        <div className="mt-9 flex items-center justify-center">
          {authed ? (
            <span className="inline-flex items-center gap-2 rounded-2xl bg-cream border-[3px] border-ink px-6 py-3.5 text-sm font-bold">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              已登录
            </span>
          ) : (
            <button
              type="button"
              onClick={onLogin}
              className="inline-flex items-center gap-2 rounded-2xl bg-ink text-blush px-7 py-4 text-sm font-bold shadow-sticker hover:-translate-y-1 transition-transform"
            >
              登录 →
            </button>
          )}
        </div>

        <footer className="mt-14 text-xs text-ink/40">© 2026 focus.beer · built by one person, with love</footer>
      </div>
    </main>
  )
}
