# Focus.beer 官网

focus.beer 主站（纯静态官网，无登录 / 账号系统依赖）。用 **Vite + React 19 + Tailwind CSS v4** 构建。

## 开发

```bash
npm install
npm run dev      # 启动开发服务器（默认 http://localhost:5173）
npm run build    # 生产构建到 dist/
npm run preview  # 本地预览生产构建
npm run lint     # ESLint 检查
npm run format   # Prettier 格式化
npm run make:og  # 重新生成社交分享图 public/og-image.png
```

Node 版本见 `.nvmrc`（20）。

## 结构

| 文件 / 目录           | 说明                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------- |
| `index.html`          | 入口，含 favicon、Open Graph / Twitter 分享 meta                                         |
| `src/main.jsx`        | React 挂载入口，导入本地字体（Outfit + Figtree，离线可用）                               |
| `src/index.css`       | Tailwind v4 主题令牌：配色、字体、贴纸阴影、blob 动画、平滑滚动、焦点环                  |
| `src/App.jsx`         | 页面主体：Navbar（含移动端菜单）/ Hero / Projects / Account / Platforms / About / Footer |
| `src/data.js`         | 所有文案与卡片数据（改内容只需动这里）                                                   |
| `src/icons.jsx`       | 三端平台 SVG 图标                                                                        |
| `public/favicon.svg`  | 站点图标（贴纸风）                                                                       |
| `public/og-image.png` | 1200×630 社交分享图                                                                      |
| `scripts/make-og.mjs` | 用 sharp 生成 OG 图的脚本                                                                |

## 设计令牌（`src/index.css`）

- 配色：`blush #f8e8ee` · `cream #fff8ee` · `ink #1a1424` · `lilac #c9a0dc` · `sky #7dd3fc` · `amber #fbbf24`
- 字体：Outfit（标题 `font-display`）+ Figtree（正文 `font-sans`），通过 `@fontsource-variable/*` 本地打包，不依赖 CDN
- 硬阴影：`shadow-sticker` / `shadow-sticker-{amber,lilac,sky}`
- 动画：`animate-blob`（背景光斑有机形变）

> 这套视觉已抽象为可复用的 `sticker-pop-ui` skill。

## 部署

纯静态站点，`npm run build` 后把 `dist/` 发布到任意静态托管即可：

- **Vercel / Netlify / Cloudflare Pages**：连接仓库，Build 命令 `npm run build`，输出目录 `dist`（多为自动识别）。
- **任意静态服务器**：直接托管 `dist/` 内容。

上线后记得把 `index.html` 里 `og:url` / `og:image` / `twitter:image` 的 `https://example.com` 换成真实域名（分享预览图需要绝对地址）。
