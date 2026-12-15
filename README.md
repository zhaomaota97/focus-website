<p align="center">
  <img src="https://raw.githubusercontent.com/zhaomaota97/focus-infra/main/docs/assets/banner-focus-website.png" alt="focus-website" width="100%" />
</p>

# focus-website

<p align="center">
  <b>整套 Focus 应用的官网、导航与下载入口</b><br/>
  <sub>React 19 · Vite 7 · Tailwind CSS v4 · Logto · OSS + CDN</sub>
</p>

<p align="center">
  <a href="https://github.com/zhaomaota97/focus-website/actions/workflows/deploy.yml"><img alt="ci" src="https://github.com/zhaomaota97/focus-website/actions/workflows/deploy.yml/badge.svg?branch=main" /></a>
  <a href="https://github.com/zhaomaota97/focus-website/commits/main"><img alt="last commit" src="https://img.shields.io/github/last-commit/zhaomaota97/focus-website?color=3da639" /></a>
  <img alt="stack" src="https://img.shields.io/badge/stack-React-1f3a5f" />
  <img alt="license" src="https://img.shields.io/badge/license-MIT-3da639" />
  <img alt="deploy" src="https://img.shields.io/badge/deploy-static%20%2B%20CDN-2496ed" />
  <a href="https://github.com/zhaomaota97/focus-infra/blob/main/docs/ECOSYSTEM.md"><img alt="ecosystem" src="https://img.shields.io/badge/eco-Focus%20Suite-6f42c1" /></a>
  <a href="https://github.com/zhaomaota97/focus-website/stargazers"><img alt="stars" src="https://img.shields.io/github/stars/zhaomaota97/focus-website?style=social" /></a>
</p>

> **本仓库是 [Focus 生态](https://github.com/zhaomaota97/focus-infra/blob/main/docs/ECOSYSTEM.md) 的一部分**：
> 统一账号（focus-auth）· 统一部署（focus-infra）· 统一分发（OSS + CDN）· 统一 AI 能力（focus-llm）。
>
> 📚 生态总览 → [ECOSYSTEM.md](https://github.com/zhaomaota97/focus-infra/blob/main/docs/ECOSYSTEM.md)

---

## ✨ 特性

- **单页官网 + 多页下载站**：主站是一份 React SPA（`/`），下载页是 `public/` 下的**独立静态页**（`/app/<slug>/`），不走 React 路由，打开即渲染。
- **未登录也能看完整官网**：登录是可选增强——登录后导航栏显示用户名与退出菜单，点击 Authorization Code + PKCE 走 Logto。
- **构建时注入 CDN 前缀**：`CDN_BASE` 环境变量在 `vite build` 时写入 `base`，JS/CSS/字体/图片自动指向 CDN，`index.html` 仍由源站提供。
- **下载页读版本清单**：`fetch('/download/<app>-version.json')` 拿版本号、精确大小、发布时间与**不可变文件名**；清单缺失时退回 `HEAD` 探测并给出「正在构建中」的明确状态。
- **贴纸风视觉系统**：硬阴影、旋转卡片、blob 光斑动画，全部用 Tailwind v4 的 `@theme` 令牌实现，无第三方 UI 库。
- **本地字体**：`@fontsource-variable/*` 打包进产物，不依赖 Google Fonts，大陆网络下也不会掉字体。
- **产物即镜像**：`type: static` 流水线把 `dist/` 塞进 nginx 镜像，安卓安装包目录以只读卷挂进容器，与下载页同源。
- **可复现的素材脚本**：`scripts/make-og.mjs` 生成社交分享图，`scripts/bake-logos.py` 把各产品 logo 烘焙成统一圆角贴片。

## 🖼 界面预览

> 真实截图（从线上环境抓取，非示意稿）。

<p align="center">
  <img src="https://raw.githubusercontent.com/zhaomaota97/focus-infra/main/docs/assets/shots/shot-focus-website-desktop.png" alt="官网首页（桌面）" width="100%" />
</p>
<p align="center"><sub>官网首页（桌面）</sub></p>

<p align="center">
  <img src="https://raw.githubusercontent.com/zhaomaota97/focus-infra/main/docs/assets/shots/shot-focus-website-mobile.png" alt="官网首页（移动端）" width="320" />
</p>
<p align="center"><sub>官网首页（移动端）</sub></p>

<p align="center">
  <img src="https://raw.githubusercontent.com/zhaomaota97/focus-infra/main/docs/assets/shots/shot-focus-website-download.png" alt="App 下载页" width="100%" />
</p>
<p align="center"><sub>App 下载页</sub></p>

---

## 🧭 生态位

整套系统长这样（本仓库用 **粗体** 标出）：

```mermaid
flowchart LR
    U["访客 / 用户"] --> W["<b>官网 focus-website</b><br/>导航 · 下载页"]
    W -- "登录（PKCE）" --> A["focus-auth<br/>统一账号"]
    W -- "静态资源" --> CDN["CDN<br/>/assets 长缓存"]
    W -- "安装包" --> DL["/download 卷<br/>APK / version.json"]
    W -- "点击进入" --> S["各业务应用<br/>caixin-web · recall-web<br/>voucherledger"]
    I["focus-infra<br/>部署流水线"] -. 构建镜像 + 渲染 Traefik 路由 .-> W
```

| 仓库 | 职责 | 与本仓库的关系 |
|---|---|---|
| [focus-auth](https://github.com/zhaomaota97/focus-auth) | 统一账号（Logto + 短信桥） | 官网登录依赖它签发的 token（SPA + PKCE） |
| [focus-db](https://github.com/zhaomaota97/focus-db) | 共享 PostgreSQL | 无直接依赖 |
| [focus-infra](https://github.com/zhaomaota97/focus-infra) | Traefik 边缘 + 可复用部署流水线 | 本仓库的构建与上线全部由它完成 |
| [focus-updates](https://github.com/zhaomaota97/focus-updates) | 自建 OTA 更新服务 | 无直接依赖（下载页只提供安装包） |
| [focus-llm](https://github.com/zhaomaota97/focus-llm) | 统一 LLM 网关 + 积分计费 | 无直接依赖 |
| [caixin-app](https://github.com/zhaomaota97/caixin-app) | 看财新 App 阅读器 | 它的安装包与下载页由本仓库托管 |
| [caixin-web](https://github.com/zhaomaota97/caixin-web) | 看财新 Web 阅读器 + API | 本仓库的项目卡片链接到它 |
| [recall-api](https://github.com/zhaomaota97/recall-api) | Recall 后端 | 无直接依赖（间接被 recall-web 调用） |
| [recall-web](https://github.com/zhaomaota97/recall-web) | Recall 网页端 | 本仓库的项目卡片链接到它 |
| [recall-app](https://github.com/zhaomaota97/recall-app) | Recall App | 它的安装包与下载页由本仓库托管 |
| [voucherledger](https://github.com/zhaomaota97/voucherledger) | 账账包（代账工作台） | 本仓库的项目卡片链接到它 |
| [focus-website](https://github.com/zhaomaota97/focus-website) | 官网 / 导航 / 下载页 | 本仓库自身 |

> 完整架构图、四条主线（账号 / 部署 / 分发 / AI）见 [ECOSYSTEM.md](https://github.com/zhaomaota97/focus-infra/blob/main/docs/ECOSYSTEM.md)。

---

## 🏗 架构

从一次 `git push` 到一个访客看到页面：

```mermaid
flowchart TB
    P["git push main"] --> G["deploy-app.yml@v2<br/>type: static"]
    subgraph BUILD["GitHub runner"]
        G --> N1["setup-node 22"]
        N1 --> N2["CDN_BASE=https://static.example.tld<br/>npm ci && npm run build"]
        N2 --> N3["dist/ + nginx.deploy.conf<br/>→ docker build"]
        N3 --> N4["push 到 ACR"]
    end
    N4 --> E["ECS: /srv/stack/focus-website"]
    E --> T["Traefik<br/>focus.beer + www.focus.beer"]
    T --> C1["容器 nginx:1.27-alpine"]
    C1 --> H["index.html（短缓存）"]
    C1 --> A1["/assets/*（30d immutable）"]
    C1 --> D1["/download/*（挂载宿主目录）"]
    H --> CDN["CDN 回源 /assets"]
    A1 --> CDN
```

页面本身的边界很清楚：

```mermaid
flowchart LR
    subgraph SPA["React SPA（Vite 打包）"]
        APP["App.jsx"] --> NAV["Navbar<br/>登录态 / 移动端菜单"]
        APP --> HERO["Hero 统计"]
        APP --> PROJ["Projects 卡片"]
        APP --> ACC["Account 统一账号"]
        APP --> PLAT["Platforms"]
        APP --> ABOUT["About + CHANGELOG"]
        DATA["data.js<br/>所有文案与卡片"] --> APP
        LOGTO["logto.js<br/>endpoint + scope"] --> APP
    end
    subgraph STATIC["public/ 静态页（不经 React）"]
        DL1["/app/caixin/index.html"]
        DL2["/app/recall/index.html"]
        VER["/download/&lt;app&gt;-version.json"]
        DL1 --> VER
        DL2 --> VER
    end
```

## 🧰 技术栈

| 类别 | 选型 | 说明 |
|---|---|---|
| 框架 | React 19 | 无路由库，靠 `window.location.pathname` 分流 `/callback` |
| 构建 | Vite 7 | `base` 由 `CDN_BASE` 决定，产物 `dist/` |
| 样式 | Tailwind CSS v4（`@tailwindcss/vite`） | 主题令牌写在 `src/index.css` 的 `@theme` 里 |
| 登录 | `@logto/react` v4 | Authorization Code + PKCE，公共客户端，无 secret |
| 字体 | `@fontsource-variable/outfit` + `figtree` | 本地打包，离线可用 |
| 静态页 | 原生 HTML + 内联 CSS/JS | 下载页不引入任何依赖，首屏最快 |
| 素材 | `sharp`（OG 图）、Pillow（logo 烘焙） | 两个一次性脚本，产物入库 |

配色与视觉令牌（`src/index.css`）：

| 令牌 | 值 | 用途 |
|---|---|---|
| `--color-blush` | `#f8e8ee` | 页面底色 |
| `--color-cream` | `#fff8ee` | 卡片底 |
| `--color-ink` | `#1a1424` | 文字与描边 |
| `--color-lilac` / `--color-sky` / `--color-amber` | `#c9a0dc` / `#7dd3fc` / `#fbbf24` | 强调色与贴纸阴影 |
| `shadow-sticker[-ink/-amber/-lilac/-sky]` | `8~11px` 硬阴影 | 贴纸质感 |
| `animate-blob` | 自定义 keyframes | 背景光斑有机形变 |

## 📁 目录结构

```text
focus-website/
├── index.html                    # SPA 入口：favicon + Open Graph / Twitter meta
├── vite.config.js                # 读取 CDN_BASE 决定 base
├── package.json                  # dev / build / preview / lint / format / make:og
├── .nvmrc                        # 本地 Node 版本（20）
├── eslint.config.js  .prettierrc.json
├── src/
│   ├── main.jsx                  # 挂载 React，包裹 LogtoProvider，导入本地字体
│   ├── App.jsx                   # Navbar / Hero / Projects / Account / Platforms / About / Footer + /callback
│   ├── data.js                   # 导航、统计、项目卡片、平台、更新日志（改文案只动这里）
│   ├── logto.js                  # Logto endpoint / scopes / redirect URI / isAdmin 约定
│   ├── icons.jsx                 # 三端平台 SVG 图标
│   ├── ui-icons.jsx              # 箭头、折叠等小图标
│   └── index.css                 # Tailwind v4 主题令牌与动画
├── public/
│   ├── favicon.svg  og-image.png
│   ├── logos/                    # 烘焙好的产品 logo 贴片
│   └── app/
│       ├── caixin/index.html     # 下载页（+ icon / logo / qr.svg）
│       └── recall/index.html
├── scripts/
│   ├── make-og.mjs               # 生成 1200×630 社交分享图
│   └── bake-logos.py             # 把 logo 源图烘焙成统一圆角贴片
└── dist/                         # 构建产物（.gitignore，不入库）
```

## 🚀 快速开始

```bash
npm install            # 或 npm ci
npm run dev            # 开发服务器，默认 http://localhost:5173
npm run build          # 生产构建到 dist/
npm run preview        # 本地预览生产构建
npm run lint           # ESLint
npm run format         # Prettier
npm run make:og        # 重新生成 public/og-image.png（需要 sharp）
python scripts/bake-logos.py   # 重新生成 public/logos/*（需要 Pillow）
```

本地想验证 CDN 输出：

```bash
CDN_BASE=https://static.example.tld npm run build
grep -o 'https://static.example.tld/assets/[^"]*' dist/index.html | head
```

### 页面结构

| 路径 | 实现 | 说明 |
|---|---|---|
| `/` | `src/App.jsx` | 主站：区块依次为 Hero → 项目 → 统一账号 → 平台 → 关于/更新日志 → 页脚 |
| `/callback` | `src/App.jsx` 内的 `Callback` | Logto 授权码回跳，处理完立刻 `location.replace('/')` |
| `/app/caixin/` | `public/app/caixin/index.html` | 下载页：版本信息、APK 按钮、扫码、安装说明、Web 版入口 |
| `/app/recall/` | `public/app/recall/index.html` | 同上，另一款应用 |
| `/download/…` | 容器内只读卷 | 宿主机 `/srv/stack/focus-website/download` 挂进 `/usr/share/nginx/html/download` |

> 下载页刻意写成**纯静态 HTML**：不依赖 React 运行时，首屏只有一次文档请求；`.app` 页没有 SPA fallback，路径写错会直接 404，便于发现链接问题。

## 🔧 环境变量与构建开关

| 名称 | 何时生效 | 默认 | 说明 |
|---|---|---|---|
| `CDN_BASE` | `vite build` 时 | 空 | 资源前缀。有值时 `base` 变成 `${CDN_BASE}/`，JS/CSS/字体/图片全部走 CDN；`index.html` 仍由源站返回 |
| `NODE_ENV` / `MODE` | 构建时 | — | Vite 标准行为 |
| `.nvmrc` | 本地 | `20` | 本地开发推荐版本；CI 里流水线用 `node_version: '22'` |

登录配置集中在 `src/logto.js`（**不通过环境变量注入**，属于公共客户端参数）：

| 项 | 取值 |
|---|---|
| `endpoint` | `https://auth.focus.beer/`（focus-auth 部署的 Logto） |
| `scopes` | `profile`（用户名）+ `roles`（ID token 带角色数组） |
| `REDIRECT_URI` | `${origin}/callback` |
| `POST_LOGOUT_URI` | `${origin}/` |
| `isAdmin(claims)` | 约定角色名 `admin`；**只是前端路由守卫，真正的权限必须由后端校验 token** |

## 📦 下载页的数据契约

下载页不写死版本号，而是读源站同目录下的版本清单：

```json
{
  "versionName": "2.0.0",
  "size": 42123456,
  "builtAt": "2026-12-01T12:34:56+08:00",
  "file": "app-2.0.0.apk",
  "url": "https://static.example.tld/download/app-2.0.0.apk"
}
```

判定顺序（实现在页面底部那段内联脚本里）：

```mermaid
flowchart TB
    A["页面加载"] --> B["fetch /download/&lt;app&gt;-version.json<br/>cache: no-store"]
    B -->|200| C["取 url（优先生效）<br/>否则 /download/&lt;file&gt;"]
    C --> D["按钮 href/download 指向版本化文件<br/>显示 版本号 · 大小 · 发布时间"]
    B -->|404| E["HEAD /download/&lt;app&gt;-app.apk<br/>探测稳定别名"]
    E -->|200| F["显示 Content-Length 大小<br/>按钮可用"]
    E -->|404| G["按钮置灰<br/>提示「安装包正在构建中」"]
    B -->|网络异常| H["提示「暂时无法获取安装包信息」"]
```

约定：安装包**文件名带版本号**、清单里的 `url` 指向 CDN；`<app>-app.apk` 只作为稳定别名兜底。扩展名 `Content-Type` 与 5 分钟短缓存由流水线生成的 nginx 配置负责（见 focus-infra README）。

## ☁️ 静态资源与 CDN

| 资源 | 缓存策略 | 谁负责 |
|---|---|---|
| `index.html` | 短缓存，每次回源 | 容器 nginx |
| `/assets/*`（带 hash 的 JS/CSS/字体） | `30d` + `immutable` | 容器 nginx + CDN |
| `/download/*` | `300s`，独立 MIME，关闭 gzip | 容器 nginx（只读卷） |
| 图片资源 | 跟随 `/assets` 规则 | 构建产物 |

- **构建时注入**而不是运行时拼接：`CDN_BASE` 写进 `base`，产物里的绝对路径一次性生成，运行时零开销、也无需额外配置接口。
- **`index.html` 不进 CDN**：保证发版后用户立刻拿到新的 hash 引用，不会出现「壳是旧的、资源是新的」。
- **带 hash 才能长缓存**：Vite 默认给 `assets/` 文件名加内容 hash，这也是敢开 `immutable` 的前提。

## 🚀 部署

推 `main` 即自动上线（`focus.beer` 与 `www.focus.beer` 同一份内容）。仓库里只有一份薄薄的 workflow：

```yaml
# .github/workflows/deploy.yml
jobs:
  deploy:
    uses: zhaomaota97/focus-infra/.github/workflows/deploy-app.yml@v2
    with:
      app: focus-website
      domain: focus.beer,www.focus.beer
      node_version: '22'
      compress: true
      build_command: "CDN_BASE=https://static.focus.beer npm ci && CDN_BASE=https://static.focus.beer npm run build"
      volumes: /srv/stack/focus-website/download:/usr/share/nginx/html/download:ro
    secrets: inherit
```

| 输入 | 值 | 作用 |
|---|---|---|
| `app` | `focus-website` | 容器名 / 目录 `/srv/stack/focus-website` / 镜像名 |
| `domain` | `focus.beer,www.focus.beer` | 两个域名同一路由；第一个是证书主域，第二个进 SAN |
| `compress` | `true` | 开 gzip，HTML/CSS/JS 体积收益明显 |
| `build_command` | 两次注入 `CDN_BASE` | `npm ci` 与 `npm run build` 都要带，保证依赖与构建看到同一个值 |
| `volumes` | 宿主 download 目录只读挂载 | 安装包随页面同源分发，不压 CDN 带宽 |

服务器侧落地位置：容器 `focus-website`（内网，不占宿主端口）、compose 在 `/srv/stack/focus-website/compose.yml`（流水线生成，勿手改）、证书由 Traefik 自动续期。

<details>
<summary><b>发版检查清单（点开）</b></summary>

```bash
# 1) 域名与证书
curl -sI https://focus.beer/ | head -3
# 2) 资源是否走 CDN
curl -s https://focus.beer/ | grep -o 'https://static[^"]*assets/[^"]*' | head -3
# 3) 下载页清单是否最新
curl -s https://focus.beer/download/caixin-version.json | head -20
# 4) 安装包可下载（注意 MIME 与长度）
curl -sI https://focus.beer/download/caixin-app.apk | grep -Ei 'content-type|content-length|HTTP'
```

</details>

## 🩺 排障 FAQ

| 现象 | 原因 / 处理 |
|---|---|
| 页面白屏，控制台 404 `/assets/*` | `CDN_BASE` 与 CDN 上实际路径不一致；本地 `CDN_BASE=https://... npm run build` 对比产物 |
| 样式全部丢失 | Tailwind v4 需要 `@tailwindcss/vite` 插件；确认 `vite.config.js` 里 plugins 未被改动 |
| 登录后回跳 `/callback` 空白 | Logto 应用里没登记 `https://focus.beer/callback`；或不支持 PKCE 的客户端类型 |
| 字体变成系统字体 | `@fontsource-variable/*` 未安装或 `main.jsx` 的 import 被删；这是**故意不用 Google Fonts** 的设计 |
| 下载按钮一直「正在构建中」 | 宿主 download 目录里缺 `<app>-version.json` 与 APK；确认只读卷挂载路径与文件名 |
| APK 下载没有进度条 | 二进制被 gzip 掉了，`Content-Length` 丢失；确认 nginx `location /download/` 的 `gzip off` 生效 |
| 改文案没生效 | 文案在 `src/data.js`，需要重新构建；若已上线则检查 CDN/浏览器缓存或容器内 `index.html` 是否为最新 |

## 📄 许可与声明

本仓库代码以 MIT 许可发布。文档中的域名（`focus.beer`、`static.focus.beer` 等）为示例地址；仓库内**不含任何服务器地址、密钥或口令**，部署凭据全部在 GitHub Secrets 中。站点上展示的产品名称与 logo 归各项目所有。

---

## 🔗 生态导航

<table>
  <tr>
    <td align="center" width="25%"><b>账号</b><br/><a href="https://github.com/zhaomaota97/focus-auth">focus-auth</a></td>
    <td align="center" width="25%"><b>数据</b><br/><a href="https://github.com/zhaomaota97/focus-db">focus-db</a></td>
    <td align="center" width="25%"><b>部署</b><br/><a href="https://github.com/zhaomaota97/focus-infra">focus-infra</a></td>
    <td align="center" width="25%"><b>OTA</b><br/><a href="https://github.com/zhaomaota97/focus-updates">focus-updates</a></td>
  </tr>
  <tr>
    <td align="center"><b>AI 网关</b><br/><a href="https://github.com/zhaomaota97/focus-llm">focus-llm</a></td>
    <td align="center"><b>阅读器 App</b><br/><a href="https://github.com/zhaomaota97/caixin-app">caixin-app</a></td>
    <td align="center"><b>阅读器 Web</b><br/><a href="https://github.com/zhaomaota97/caixin-web">caixin-web</a></td>
    <td align="center"><b>官网</b><br/><a href="https://github.com/zhaomaota97/focus-website">focus-website</a></td>
  </tr>
  <tr>
    <td align="center"><b>Recall API</b><br/><a href="https://github.com/zhaomaota97/recall-api">recall-api</a></td>
    <td align="center"><b>Recall Web</b><br/><a href="https://github.com/zhaomaota97/recall-web">recall-web</a></td>
    <td align="center"><b>Recall App</b><br/><a href="https://github.com/zhaomaota97/recall-app">recall-app</a></td>
    <td align="center"><b>账账包</b><br/><a href="https://github.com/zhaomaota97/voucherledger">voucherledger</a></td>
  </tr>
</table>

<p align="center"><sub>Focus Suite · 自托管 · 统一账号 · 统一部署</sub></p>
