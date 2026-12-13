import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// CDN_BASE 由 CI 注入（如 https://static.focus.beer）：
// 有值时 JS/CSS/图片走 CDN，index.html 仍由源站提供；留空则保持同源。
const cdnBase = (process.env.CDN_BASE || '').replace(/\/+$/, '')

export default defineConfig({
  base: cdnBase ? `${cdnBase}/` : '/',
  plugins: [react(), tailwindcss()],
})