import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LogtoProvider } from '@logto/react'
// 本地字体(离线可用,不依赖 Google Fonts CDN)
import '@fontsource-variable/outfit'
import '@fontsource-variable/figtree'
import App from './App.jsx'
import { logtoConfig } from './logto.js'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LogtoProvider config={logtoConfig}>
      <App />
    </LogtoProvider>
  </StrictMode>
)
