import { UserScope } from '@logto/react'

// Logto 统一账号（focus-auth 部署）。client_id 来自 Logto 应用 focus-web。
export const logtoConfig = {
  endpoint: 'https://auth.focus.beer/',
  appId: 'w2qykgc2onempma7tq3rs',
  // roles 让 ID token 带上用户角色（数组），前端据此区分管理员与普通用户
  scopes: [UserScope.Profile, UserScope.Roles],
}

const origin =
  typeof window !== 'undefined' ? window.location.origin : 'https://focus.beer'

export const REDIRECT_URI = `${origin}/callback`
export const POST_LOGOUT_URI = `${origin}/`

/** 管理后台地址（与网站同源之外，单独域名） */
export const ADMIN_CONSOLE_URL = 'https://admin.auth.focus.beer/'

/**
 * 从 ID token claims 判断是否为管理员。
 * 角色名来自 Logto default 租户的 Roles（当前约定：`admin`）。
 */
export function isAdmin(claims) {
  const roles = claims?.roles
  return Array.isArray(roles) && roles.includes('admin')
}
