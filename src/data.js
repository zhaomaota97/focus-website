// 顶部导航
export const NAV_LINKS = [
  { href: '#projects', label: '项目' },
  { href: '#account', label: '账号' },
  { href: '#platforms', label: '平台' },
  { href: '#about', label: '关于' },
]

// Hero 统计卡片（先大概写，后续再调）
export const STATS = [
  { value: '6', label: '款应用', box: 'bg-lilac -rotate-2' },
  { value: '3', label: '端原生', box: 'bg-sky rotate-1' },
  { value: '1', label: '套统一账号', box: 'bg-amber -rotate-1' },
  { value: '全栈', label: '一人自研', box: 'bg-cream border-[3px] border-ink rotate-2' },
]

// 项目卡片（样式字段保留 kai-labs 原样，仅换内容 + 加真实链接；文案先大概写）
export const PROJECTS = [
  {
    number: '01',
    numberColor: 'text-ink/10',
    wrapper: 'md:col-span-6 rotate-1 bg-lilac text-ink shadow-sticker-lilac',
    icon: '财',
    logo: '/logos/caixin-logo.png',
    iconClass: 'bg-cream text-lilac',
    status: '已上线',
    statusClass: 'bg-cream text-ink',
    category: '深度报道',
    count: 'caixin.focus.beer',
    categoryColor: 'opacity-60',
    name: '看财新',
    desc: '财新周刊 850+ 期、近 3 万篇报道，登录后网页与安卓双端在线阅读。',
    descColor: 'text-ink/70',
    platforms: ['web', 'android'],
    badgeClass: 'bg-cream text-ink',
    href: 'https://caixin.focus.beer',
    androidHref: '/app/caixin/',
  },
  {
    number: '02',
    numberColor: 'text-ink/10',
    wrapper: 'md:col-span-6 md:col-start-7 -rotate-2 md:mt-14 bg-sky text-ink shadow-sticker-sky',
    icon: 'R',
    logo: '/logos/recall-logo.png',
    iconClass: 'bg-cream text-sky',
    status: '已上线',
    statusClass: 'bg-cream text-ink',
    category: 'AI 剪藏',
    count: 'recall.focus.beer',
    categoryColor: 'opacity-60',
    name: 'recall',
    desc: '随手收藏，AI 自动解析归档，语义检索一搜即得。',
    descColor: 'text-ink/70',
    platforms: ['web', 'android'],
    badgeClass: 'bg-cream text-ink',
    href: 'https://recall.focus.beer',
    androidHref: '/app/recall/',
  },
  {
    number: '03',
    numberColor: 'text-ink/10',
    wrapper: 'md:col-span-5 rotate-2 md:-mt-6 bg-amber text-ink shadow-sticker-amber',
    icon: '学',
    iconClass: 'bg-cream text-amber',
    status: '已上线',
    statusClass: 'bg-cream text-ink',
    category: '可视化学习',
    count: 'study.focus.beer',
    categoryColor: 'opacity-60',
    name: 'focus-study',
    desc: '输入一个概念，生成可交互的教学演示，边玩边懂。',
    descColor: 'text-ink/70',
    platforms: ['web'],
    badgeClass: 'bg-cream text-ink',
    href: 'https://study.focus.beer',
  },
  {
    number: '04',
    numberColor: 'text-ink/10',
    wrapper:
      'md:col-span-7 md:col-start-6 -rotate-1 bg-cream text-ink border-[3px] border-ink shadow-sticker',
    icon: '账',
    logo: '/logos/zzb-logo.png',
    iconClass: 'bg-lilac text-cream',
    status: '已上线',
    statusClass: 'bg-cream text-ink',
    category: '代账工作台',
    count: 'zzb.focus.beer',
    categoryColor: 'opacity-60',
    name: '账账包',
    desc: '发票导入 → 模板生成凭证 → 期末结转 → 账簿报表，每一笔都能追溯到规则。',
    descColor: 'text-ink/70',
    platforms: ['web'],
    badgeClass: 'bg-cream text-ink',
    href: 'https://zzb.focus.beer',
  },
  {
    number: '05',
    numberColor: 'text-ink/10',
    wrapper: 'md:col-span-5 -rotate-1 bg-sky text-ink shadow-sticker-sky',
    icon: '词',
    iconClass: 'bg-cream text-sky',
    status: '公测中',
    statusClass: 'bg-cream text-ink',
    category: '背单词',
    count: 'word.focus.beer',
    categoryColor: 'opacity-60',
    name: 'focus-word',
    desc: '轻量记单词，间隔重复 + 例句语境，碎片时间也能背。',
    descColor: 'text-ink/70',
    platforms: ['web', 'android'],
    badgeClass: 'bg-cream text-ink',
    href: 'https://word.focus.beer',
  },
  {
    number: '06',
    numberColor: 'text-blush/10',
    wrapper:
      'md:col-span-6 md:col-start-7 rotate-2 md:-mt-10 bg-ink text-blush shadow-sticker-lilac',
    icon: '火',
    logo: '/logos/openham-logo.png',
    iconClass: 'bg-amber text-ink',
    status: '已上线',
    statusClass: 'bg-amber text-ink',
    category: '桌面效率台',
    count: 'openham.focus.beer',
    categoryColor: 'text-amber',
    name: 'OpenHam',
    desc: 'AI 聊天、待办、联机小游戏，常驻托盘随手唤起。',
    descColor: 'text-blush/70',
    platforms: ['windows'],
    badgeClass: 'bg-blush text-ink',
    href: 'https://openham.focus.beer',
  },
]

// 统一账号特性（真实：Logto 统一身份 + 共享后端）
export const ACCOUNT_FEATURES = [
  { tag: 'SSO', text: 'Logto 统一登录，一个账号通所有应用' },
  { tag: 'Sync', text: '共享后端与数据库，换端不重来' },
  { tag: 'Gateway', text: '共享 LLM 网关，用量统一记账' },
  { tag: 'Storage', text: '统一对象存储，素材云端互通' },
]

// 账号区右侧设备卡
export const DEVICE_CARDS = [
  { type: 'web', label: '网页端', border: 'border-sky', chip: 'bg-sky', rotate: 'rotate-6' },
  {
    type: 'android',
    label: '安卓',
    border: 'border-amber',
    chip: 'bg-amber',
    rotate: '-rotate-12',
  },
  {
    type: 'windows',
    label: 'Windows',
    border: 'border-lilac',
    chip: 'bg-lilac',
    rotate: 'rotate-3',
  },
]

// 平台介绍（先大概写）
export const PLATFORMS = [
  {
    type: 'web',
    title: '浏览器',
    badge: '6 / 6',
    desc: 'Next.js / Vite，Caddy 反代 + GitHub CI 自动部署，主力端。',
    box: 'bg-sky -rotate-1',
  },
  {
    type: 'android',
    title: 'Android',
    badge: '2 / 6',
    desc: 'recall（Expo/RN）、reader（Capacitor）原生打包，接系统能力。',
    box: 'bg-amber rotate-2',
  },
  {
    type: 'windows',
    title: 'Windows',
    badge: '1 / 6',
    desc: 'OpenHam：PyQt6 桌面端，常驻托盘 + 全局热键唤起。',
    box: 'bg-lilac -rotate-2',
  },
]

// 更新日志（真实里程碑，先大概写）
export const CHANGELOG = [
  { text: '看财新上线 · 网页与安卓双端，统一账号登录', date: '2026.12', dot: 'bg-amber' },
  { text: '全平台 LLM 收口到统一网关', date: '2026.06', dot: 'bg-lilac' },
  { text: 'recall 迁出 Supabase · 接入统一账号', date: '2026.06', dot: 'bg-sky' },
  { text: 'reader / study 纳入统一平台', date: '2026.05', dot: 'bg-amber' },
  { text: '统一身份（Logto）与后端上线', date: '2026.04', dot: 'bg-lilac' },
]
