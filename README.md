# Focus.beer 官网

focus.beer 主站。用 **Vite + React 19 + Tailwind CSS v4** 构建，登录接 **Logto**（`auth.focus.beer`）。

- 登录方式：用户名/密码 或 手机号验证码（Logto 统一账号，见 [focus-auth](../focus-auth)）
- 客户端：Logto 应用 `focus-web`（SPA + PKCE），回调 `https://focus.beer/callback`
- 未登录也能看完整官网；登录后导航栏显示用户名，可退出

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

推 `main` 即自动上线 **https://focus.beer**（`www.focus.beer` 同一份内容）。

流水线统一放在 [`focus-infra`](https://github.com/zhaomaota97/focus-infra)：GitHub Actions 构建 → 镜像经 SSH 送到 ECS → 渲染 compose → Traefik 自动路由并签发证书 → 健康检查失败自动回滚。本仓库只需要 `.github/workflows/deploy.yml` 那 9 行。

服务器上的落地位置：

| 项 | 位置 |
|---|---|
| 容器 | `focus-website`（内网，不占宿主端口） |
| compose | `/srv/stack/focus-website/compose.yml`（流水线生成，勿手改） |
| 边缘 | `/srv/edge/traefik`，TLS 证书自动续期，无需 certbot |

本地构建仍然是 `npm run build`，产物在 `dist/`。

