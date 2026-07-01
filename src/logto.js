import { UserScope } from '@logto/react'

// 复用 nav-portal 原有的 Logto 应用（焦点 focus.beer 门禁）。
export const logtoConfig = {
  endpoint: 'https://auth.focus.beer/',
  appId: 'yzrrq80tfxhufefw3ebvq',
  scopes: [UserScope.Profile, UserScope.Email],
}

const origin = typeof window !== 'undefined' ? window.location.origin : 'https://focus.beer'
export const REDIRECT_URI = origin + '/callback'
export const POST_LOGOUT_URI = origin + '/'

// 本地 dev（Vite）：Logto 回调只允许 focus.beer，本地登录不了 → 直接当 ning 看官网。
export const DEV = import.meta.env.DEV
