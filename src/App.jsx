import { useState, useEffect, useRef } from 'react'
import { useLogto, useHandleSignInCallback } from '@logto/react'
import { PlatformIcon, PLATFORM_LABEL } from './icons.jsx'
import { IconArrowRight, IconChevronDown } from './ui-icons.jsx'
import {
  NAV_LINKS,
  STATS,
  PROJECTS,
  ACCOUNT_FEATURES,
  DEVICE_CARDS,
  PLATFORMS,
  CHANGELOG,
} from './data.js'
import { REDIRECT_URI, POST_LOGOUT_URI } from './logto.js'

// 登录/账号由 Logto 统一提供（auth.focus.beer），未登录时仍展示完整官网。
function Navbar({ user, authed, onLogin, onLogout }) {
  const [open, setOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const accountRef = useRef(null)
  const name = user?.username || user?.name || '已登录'

  // 点空白处 / 按 Esc 关闭账号菜单（鼠标划走也会关，但菜单与按钮之间没有空隙，不会误关）
  useEffect(() => {
    if (!menuOpen) return
    const close = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) setMenuOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('touchstart', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('touchstart', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 pt-6">
      <nav className="relative flex items-center justify-between rounded-full bg-cream border-[3px] border-ink px-5 py-3 shadow-sticker">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 font-display text-lg"
        >
          <span className="inline-block h-4 w-4 rounded-md bg-lilac border-2 border-ink" />
          focus.beer
        </a>

        {/* 桌面导航 */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-lilac transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {authed ? (
            <div
              ref={accountRef}
              className="relative hidden sm:block"
              onMouseEnter={() => setMenuOpen(true)}
              onMouseLeave={() => setMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink text-blush px-4 py-2 text-xs font-bold cursor-pointer"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                {name}
                <IconChevronDown size={11} className="opacity-70" />
              </button>
              {menuOpen && (
                /* pt-2 而不是 mt-2：让「按钮→菜单」之间没有无主空隙，鼠标下移不会触发 mouseleave */
                <div className="absolute right-0 top-full pt-2 z-50">
                  <div
                    role="menu"
                    className="min-w-[132px] rounded-2xl bg-cream border-[3px] border-ink shadow-sticker p-2"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={onLogout}
                      className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold hover:bg-lilac hover:text-cream transition-colors"
                    >
                      退出登录
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onLogin}
              className="hidden sm:inline-flex items-center rounded-full bg-ink text-blush px-4 py-2 text-xs font-bold cursor-pointer"
            >
              登录
            </button>
          )}

          {/* 汉堡按钮:仅移动端 */}
          <button
            type="button"
            aria-label="打开菜单"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-full border-2 border-ink bg-cream"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* 移动端下拉菜单 */}
        {open && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-3 rounded-[28px] bg-cream border-[3px] border-ink shadow-sticker p-4 flex flex-col gap-1 z-50">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-2xl text-sm font-semibold hover:bg-lilac hover:text-cream transition-colors"
              >
                {l.label}
              </a>
            ))}
            {authed ? (
              <button
                type="button"
                onClick={onLogout}
                className="mt-1 px-4 py-3 rounded-2xl bg-ink text-blush text-sm font-bold text-center"
              >
                {name} · 退出登录
              </button>
            ) : (
              <button
                type="button"
                onClick={onLogin}
                className="mt-1 px-4 py-3 rounded-2xl bg-ink text-blush text-sm font-bold text-center"
              >
                登录
              </button>
            )}
          </div>
        )}
      </nav>
    </div>
  )
}

function Hero() {
  return (
    <header id="top" className="relative mb-32 md:mb-40">
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-[2px] border-ink text-xs font-semibold -rotate-3 bg-amber">
          <span className="h-1.5 w-1.5 rounded-full bg-ink animate-pulse" />
          Indie Developer Studio · v2026
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream border-[2px] border-ink text-xs font-semibold rotate-2">
          6 apps · 3 platforms · 1 account
        </span>
      </div>

      <h1 className="font-display text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.95] tracking-tight max-w-4xl -rotate-1 origin-left">
        六款 <span className="text-lilac">AI</span> 应用，
        <br />
        一个{' '}
        <span className="relative inline-block">
          <span className="relative z-10">账号</span>
          <span className="absolute inset-x-0 bottom-1 h-4 bg-amber -z-0 -skew-y-2" />
        </span>{' '}
        全端同步。
      </h1>

      <div className="mt-10 flex flex-col md:flex-row md:items-end gap-8 md:gap-16">
        <p className="text-lg md:text-xl text-ink/70 max-w-lg leading-relaxed">
          我是 ning —— 独立开发者。这里是我全部的 AI 项目： Web、Android、Windows
          三端，共享同一套账号、后端与数据。
        </p>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-2xl bg-ink text-blush px-6 py-4 text-sm font-bold shadow-sticker-ink hover:shadow-sticker-ink-hover hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
          >
            查看全部 6 款
            <IconArrowRight size={16} />
          </a>
          <a
            href="#account"
            className="inline-flex items-center gap-2 rounded-2xl bg-cream border-[3px] border-ink px-6 py-3.5 text-sm font-bold hover:bg-lilac hover:text-cream transition-colors"
          >
            了解统一账号
          </a>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className={`${s.box} rounded-[28px] p-5 shadow-sticker hover:rotate-0 transition-transform`}
          >
            <dt className="font-display text-4xl md:text-5xl">{s.value}</dt>
            <dd className="mt-1 text-xs font-semibold uppercase tracking-widest opacity-70">
              {s.label}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  )
}

function ProjectCard({ p }) {
  const openMain = () => {
    if (p.href) window.open(p.href, '_blank', 'noopener')
  }

  return (
    <div
      role="link"
      tabIndex={0}
      onClick={openMain}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          openMain()
        }
      }}
      className={`group cursor-pointer ${p.wrapper} p-8 rounded-[40px] min-h-[300px] flex flex-col justify-between transition-all duration-500 hover:rotate-0 hover:-translate-y-1 relative overflow-hidden`}
    >
      <span
        className={`absolute -top-2 -right-2 font-display font-bold text-[8rem] leading-none ${p.numberColor} pointer-events-none select-none`}
      >
        {p.number}
      </span>

      <div className="flex items-start justify-between gap-4 relative">
        {p.logo ? (
          /* 容器裁切 + 图片放大一点：把源图自带的白边裁掉，logo 才会贴满这个形状 */
          <span className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border-[2.5px] border-ink block">
            <img
              src={p.logo}
              alt={`${p.name} logo`}
              className="h-full w-full object-cover scale-[1.08]"
              loading="lazy"
            />
          </span>
        ) : (
          <div
            className={`h-14 w-14 rounded-2xl border-[2.5px] border-ink flex items-center justify-center font-display text-xl ${p.iconClass}`}
          >
            {p.icon}
          </div>
        )}
        <span
          className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border-2 border-ink ${p.statusClass}`}
        >
          {p.status}
        </span>
      </div>

      <div className="relative">
        <p className={`text-[11px] font-bold uppercase tracking-widest mb-2 ${p.categoryColor}`}>
          {p.category} · {p.count}
        </p>
        <h3 className="font-display text-3xl md:text-4xl font-bold mb-3 leading-tight">{p.name}</h3>
        <p className={`text-sm leading-relaxed ${p.descColor} max-w-sm`}>{p.desc}</p>
        <div className="mt-5 flex items-center gap-2 flex-wrap">
          {p.platforms.map((t) => {
            const isDownload = t === 'android' && p.androidHref
            const link = isDownload ? p.androidHref : p.href
            return (
              <a
                key={t}
                href={link || '#'}
                target={link && link.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                title={
                  isDownload ? '下载安卓安装包' : `打开${PLATFORM_LABEL[t]}版`
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border-2 border-ink transition-colors ${p.badgeClass} ${
                  isDownload ? 'hover:bg-ink hover:text-cream' : 'hover:bg-ink hover:text-cream'
                }`}
              >
                <PlatformIcon type={t} />
                {PLATFORM_LABEL[t]}
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="mb-32 md:mb-40 relative">
      <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-[2px] border-ink text-xs font-semibold rotate-2 mb-4 bg-sky">
            / projects
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tight max-w-2xl leading-[1.05]">
            每一款都在解决
            <br />
            我自己遇到的问题。
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.number} p={p} />
        ))}
      </div>
    </section>
  )
}

function Account({ onLogin }) {
  return (
    <section id="account" className="mb-32 md:mb-40">
      <div className="relative flex flex-col md:flex-row items-center gap-12 bg-cream/60 backdrop-blur-sm p-8 md:p-14 rounded-[60px] border-[3px] border-dashed border-lilac">
        <span className="absolute -top-5 left-10 bg-amber border-[3px] border-ink rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest -rotate-3 shadow-sticker">
          ★ 统一账号
        </span>

        <div className="flex-1">
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-[1.05] mb-6 tracking-tight">
            一个账号，
            <br />
            <span className="text-lilac">无限连结。</span>
          </h2>
          <p className="text-ink/70 mb-8 max-w-md leading-relaxed">
            无需为每款应用重复注册。你的偏好、订阅额度、云端素材， 在 Web、Android、Windows
            之间实时同步。换设备不重登，换应用不重付。
          </p>
          <ul className="space-y-3 mb-8 text-sm">
            {ACCOUNT_FEATURES.map((f) => (
              <li key={f.tag} className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center h-7 min-w-[64px] rounded-full bg-ink text-blush text-[10px] font-bold uppercase tracking-widest px-3">
                  {f.tag}
                </span>
                <span className="text-ink/80">{f.text}</span>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 flex-wrap">
            <button
              type="button"
              onClick={onLogin}
              className="px-6 py-3.5 bg-ink text-blush rounded-2xl font-bold text-sm shadow-sticker-ink hover:shadow-sticker-ink-hover hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
            >
              创建账号
            </button>
            <a
              href="#projects"
              className="px-6 py-3 border-[3px] border-ink rounded-2xl font-bold text-sm hover:bg-amber transition-colors"
            >
              查看支持的应用
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center items-center gap-4 md:gap-6 flex-wrap min-h-[280px]">
          {DEVICE_CARDS.map((d) => (
            <div
              key={d.type}
              className={`w-28 h-28 md:w-32 md:h-32 bg-cream rounded-3xl border-[3px] ${d.border} shadow-sticker ${d.rotate} hover:rotate-0 transition-transform flex flex-col items-center justify-center gap-2`}
            >
              <div
                className={`h-10 w-10 rounded-xl ${d.chip} border-2 border-ink flex items-center justify-center text-ink`}
              >
                <PlatformIcon type={d.type} className="scale-125" />
              </div>
              <span className="text-xs font-bold">{d.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Platforms() {
  return (
    <section id="platforms" className="mb-32 md:mb-40">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-[2px] border-ink text-xs font-semibold -rotate-2 mb-4 bg-lilac text-cream">
        / platforms
      </span>
      <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight max-w-3xl mb-12 leading-[1.05]">
        不是套壳网页。
        <br />
        每端都是原生打磨。
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PLATFORMS.map((p) => (
          <div
            key={p.type}
            className={`${p.box} rounded-[40px] p-8 shadow-sticker hover:rotate-0 transition-transform`}
          >
            <div className="flex items-center justify-between mb-8">
              <div className="h-14 w-14 rounded-2xl bg-cream border-[3px] border-ink flex items-center justify-center">
                <PlatformIcon type={p.type} className="scale-150" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest bg-ink text-blush px-3 py-1.5 rounded-full">
                {p.badge} 应用
              </span>
            </div>
            <h3 className="font-display text-3xl font-bold mb-3">{p.title}</h3>
            <p className="text-sm text-ink/80 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mb-24">
      <div>
        <h4 className="font-display text-3xl font-bold mb-6 inline-block relative">
          关于我
          <span className="absolute -bottom-1 left-0 right-0 h-3 bg-amber -z-10 -skew-y-2" />
        </h4>
        <p className="text-ink/70 leading-relaxed max-w-md mb-6">
          一个人做的一套 AI 工具。 从生成器到阅读器，从桌面到手机 ——
          共享同一套账号、网关与后端，持续迭代。
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:zning1003@gmail.com"
            className="px-4 py-2 rounded-full bg-ink text-blush text-xs font-bold"
          >
            zning1003@gmail.com
          </a>
          <a
            href="https://github.com/zhaomaota97"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-full border-[2.5px] border-ink text-xs font-bold hover:bg-lilac hover:text-cream transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>

      <div>
        <h4 className="font-display text-3xl font-bold mb-6 inline-block relative">
          更新日志
          <span className="absolute -bottom-1 left-0 right-0 h-3 bg-sky -z-10 -skew-y-2" />
        </h4>
        <ul className="space-y-3">
          {CHANGELOG.map((c) => (
            <li
              key={c.date}
              className="flex items-center justify-between gap-4 bg-cream border-[2.5px] border-ink rounded-2xl px-4 py-3 hover:-translate-y-0.5 transition-transform"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`shrink-0 h-2.5 w-2.5 rounded-full border-2 border-ink ${c.dot}`}
                />
                <span className="text-sm font-medium truncate">{c.text}</span>
              </div>
              <span className="shrink-0 text-[11px] font-bold opacity-50 tabular-nums">
                {c.date}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t-2 border-dashed border-ink/20 pt-8 pb-4 flex flex-wrap items-center justify-between gap-3 text-xs">
      <div className="flex items-center gap-2 font-semibold">
        <span className="inline-block h-3 w-3 rounded-md bg-lilac border-2 border-ink" />© 2026
        focus.beer · built by one person, with love
      </div>
      <div className="text-ink/45">
        <a
          href="http://beian.miit.gov.cn/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-ink transition-colors"
        >
          沪ICP备2026027285号-1
        </a>
      </div>
      <div className="flex items-center gap-2 opacity-70">
        <span className="inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        all systems operational · Shanghai
      </div>
    </footer>
  )
}

function StudioSite({ user, authed, onLogin, onLogout }) {
  return (
    <main className="min-h-screen w-full bg-blush text-ink font-sans overflow-x-hidden">
      <Navbar user={user} authed={authed} onLogin={onLogin} onLogout={onLogout} />
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24 relative">
        {/* 背景光斑 */}
        <div className="pointer-events-none absolute -top-10 -right-16 h-72 w-72 bg-sky/50 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute top-[600px] -left-24 h-80 w-80 bg-lilac/50 blur-3xl animate-blob" />

        <Hero />
        <Projects />
        <Account onLogin={onLogin} />
        <Platforms />
        <About />
        <Footer />
      </div>
    </main>
  )
}

// /callback 由 Logto 整页重定向到达（全新挂载），在这里处理授权码。
function Callback() {
  useHandleSignInCallback(() => window.location.replace('/'))
  return <div className="min-h-screen w-full bg-blush" />
}

function MainApp() {
  const { isAuthenticated, isLoading, getIdTokenClaims, signIn, signOut } = useLogto()
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (isLoading) return
    if (isAuthenticated) {
      getIdTokenClaims()
        .then((claims) => {
          setUser(claims)
          setReady(true)
        })
        .catch(() => setReady(true))
    } else {
      setReady(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, isAuthenticated])

  if (!ready) return <div className="min-h-screen w-full bg-blush" />

  return (
    <StudioSite
      user={user}
      authed={isAuthenticated}
      onLogin={() => signIn(REDIRECT_URI)}
      onLogout={() => signOut(POST_LOGOUT_URI)}
    />
  )
}

export default function App() {
  if (typeof window !== 'undefined' && window.location.pathname === '/callback') {
    return <Callback />
  }
  return <MainApp />
}
