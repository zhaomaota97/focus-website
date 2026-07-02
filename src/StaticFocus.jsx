// 「专注 · Focus」遮挡页：非站主 / 未登录访客看到的静态内容页。
// 目的：把 focus.beer 伪装成一个讲「专注」的内容站，不暴露真实项目导航。
// 仅站主 ning 登录后才看到完整官网。（右下角有极不起眼的登录入口，供站主唤起 Logto。）

const BENEFITS = [
  '专注于当下，能显著降低被信息轰炸带来的内耗与不安。',
  '长时间沉浸于一件事，效率与质量都远高于频繁切换。',
  '专注一点点，时间会把微小的坚持放大成巨大的成就。',
]

const PEOPLE = [
  {
    who: '达尔文',
    text: '专注于同一个课题，反复观察、记录、推敲，最终写出改变世界的《物种起源》。',
  },
  {
    who: '乔布斯',
    text: '“专注和简单一直是我的秘诀之一。”——他专注，把产品线砍到极简。',
  },
  {
    who: '牛顿',
    text: '被问及如何发现万有引力，他答：“我一直在想它。”专注，是其一切发现的源头。',
  },
]

export default function StaticFocus({ onLogin }) {
  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#faf9f6',
        color: '#1f2328',
        fontFamily: '"PingFang SC", "Microsoft YaHei", -apple-system, system-ui, sans-serif',
        lineHeight: 1.85,
      }}
    >
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '72px 24px 80px' }}>
        <header style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 13, letterSpacing: '0.12em', color: '#9a9a93', fontWeight: 600 }}>
            FOCUS
          </div>
          <h1 style={{ fontSize: 'clamp(30px, 6vw, 46px)', fontWeight: 800, letterSpacing: '-0.02em', margin: '8px 0 0' }}>
            专注网 · Focus
          </h1>
          <p style={{ fontSize: 17, color: '#5b6069', margin: '16px 0 0' }}>
            专注，是把分散的注意力收拢于一处的能力。在信息纷扰的时代，
            能长时间沉浸于一件事，本身就是一种稀缺的天赋。
          </p>
        </header>

        <section style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 14px' }}>专注的好处</h2>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {BENEFITS.map((b) => (
              <li key={b} style={{ display: 'flex', gap: 12, padding: '7px 0', color: '#3a3f47' }}>
                <span style={{ color: '#c79a3e', flex: 'none' }}>—</span>
                {b}
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 16px' }}>专注而成就的人</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {PEOPLE.map((p) => (
              <div
                key={p.who}
                style={{
                  background: '#fff',
                  border: '1px solid #ecebe6',
                  borderRadius: 14,
                  padding: '18px 20px',
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{p.who}</div>
                <div style={{ color: '#5b6069', fontSize: 15 }}>{p.text}</div>
              </div>
            ))}
          </div>
        </section>

        <blockquote
          style={{
            margin: 0,
            padding: '20px 24px',
            borderLeft: '3px solid #c79a3e',
            background: '#f5f2ea',
            borderRadius: '0 12px 12px 0',
            fontSize: 17,
            fontWeight: 500,
            color: '#37342c',
          }}
        >
          专注一点点，时间会把微小的坚持，放大成巨大的成就。
        </blockquote>

        <footer style={{ marginTop: 56, paddingTop: 20, borderTop: '1px solid #eeede8', fontSize: 12.5, color: '#a9a9a2' }}>
          <div style={{ textAlign: 'center' }}>
            <a
              href="http://beian.miit.gov.cn/"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#a9a9a2', textDecoration: 'none' }}
            >
              沪ICP备2026027285号-1
            </a>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
            <span>© 2026 focus.beer</span>
            <button
              onClick={onLogin}
              style={{ background: 'transparent', border: 0, color: '#c9c9c2', cursor: 'pointer', fontSize: 12.5, padding: 0 }}
              aria-label="登录"
            >
              ·
            </button>
          </div>
        </footer>
      </div>
    </main>
  )
}
