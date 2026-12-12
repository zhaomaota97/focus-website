import { UserScope } from '@logto/react'

// Logto 统一账号（focus-auth 部署）。client_id 来自 Logto 应用 focus-web。
export const logtoConfig = {
  endpoint: 'https://auth.focus.beer/',
  appId: 'w2qykgc2onempma7tq3rs',
  scopes: [UserScope.Profile],
}

const origin =
  typeof window !== 'undefined' ? window.location.origin : 'https://focus.beer'

export const REDIRECT_URI = `${origin}/callback`
export const POST_LOGOUT_URI = `${origin}/`
