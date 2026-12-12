import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// 本地字体(离线可用,不依赖 Google Fonts CDN)
import '@fontsource-variable/outfit'
import '@fontsource-variable/figtree'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
