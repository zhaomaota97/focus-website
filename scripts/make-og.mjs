// 生成 1200×630 的社交分享图 public/og-image.png(贴纸风)。
// 用法:node scripts/make-og.mjs
// 说明:运行环境无中文字体,故用拉丁文案以避免渲染成豆腐块。
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const out = resolve(__dirname, '../public/og-image.png')

const C = {
  blush: '#f8e8ee',
  cream: '#fff8ee',
  ink: '#1a1424',
  lilac: '#c9a0dc',
  sky: '#7dd3fc',
  amber: '#fbbf24',
}

// 一张“贴纸卡”:先画 ink 硬阴影,再画彩色卡片(可整体旋转)
const card = (x, y, w, h, fill, rot) => `
  <g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
    <rect x="${x + 12}" y="${y + 12}" width="${w}" height="${h}" rx="28" fill="${C.ink}"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="${fill}" stroke="${C.ink}" stroke-width="4"/>
  </g>`

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.blush}"/>

  <!-- 右侧装饰贴纸拼贴 -->
  ${card(740, 90, 250, 170, C.lilac, -6)}
  ${card(930, 250, 210, 150, C.sky, 5)}
  ${card(770, 360, 220, 160, C.amber, -3)}

  <!-- Logo -->
  <g transform="translate(80 74)">
    <rect x="0" y="0" width="46" height="46" rx="12" fill="${C.lilac}" stroke="${C.ink}" stroke-width="3"/>
    <text x="62" y="34" font-family="sans-serif" font-weight="700" font-size="34" fill="${C.ink}">kai.labs</text>
  </g>

  <!-- 主标题 -->
  <text x="78" y="300" font-family="sans-serif" font-weight="800" font-size="92" fill="${C.ink}" letter-spacing="-2">Six AI apps,</text>
  <!-- “one” 下面垫一条 amber 荧光条 -->
  <g transform="rotate(-2 250 390)">
    <rect x="76" y="372" width="196" height="26" fill="${C.amber}"/>
  </g>
  <text x="78" y="405" font-family="sans-serif" font-weight="800" font-size="92" fill="${C.ink}" letter-spacing="-2">one account.</text>

  <!-- 药丸标签 -->
  <g transform="translate(80 470)">
    <rect x="0" y="0" width="560" height="56" rx="28" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>
    <text x="28" y="37" font-family="sans-serif" font-weight="600" font-size="26" fill="${C.ink}">6 apps · 3 platforms · 1 account</text>
  </g>

  <text x="80" y="588" font-family="sans-serif" font-weight="600" font-size="24" fill="${C.ink}" opacity="0.6">Web · Android · Windows — synced by one Kai ID</text>
</svg>`

sharp(Buffer.from(svg))
  .png()
  .toFile(out)
  .then((info) => console.log(`✓ og-image.png ${info.width}×${info.height} 已生成`))
  .catch((err) => {
    console.error('生成失败:', err.message)
    process.exit(1)
  })
