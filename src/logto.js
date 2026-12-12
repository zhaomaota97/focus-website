import { UserScope } from '@logto/react'

// Logto 统一账号（focus-auth 部署）。client_id 来自 Logto 应用 focus-web。
export const logtoConfig = {
  endpoint: 'https://auth.focus.beer/',
  appId: 'w2qykgc2onempma7tq3rs',
  // profiles: 用户名等基础信息；roles: 让 ID token 带上用户角色数组
  scopes: [UserScope.Profile, UserScope.Roles],
}

const origin =
  typeof window !== 'undefined' ? window.location.origin : 'https://focus.beer'

export const REDIRECT_URI = `${origin}/callback`
export const POST_LOGOUT_URI = `${origin}/`

/**
 * 是否为管理员（用于"页面级访问控制"，不是 UI 装饰）。
 *
 * 约定：Logto default 租户里的角色名 `admin` 即为管理员。
 * 角色由管理台 Users → Roles 授予，或
 *   POST /api/users/<id>/roles  body {"roleIds":["w9ukhscwllmx6jtjujrqu"]}
 *
 * 用法（页面还没有，等有了照这个写）：
 *
 *   import { isAdmin } from './logto.js'
 *   function AdminPage({ claims }) {
 *     if (!isAdmin(claims)) return <Navigate to="/" replace />
 *     return <...真正的内容 />
 *   }
 *
 * ⚠️ 这只是前端路由守卫，能挡住"误入"，挡不住"故意绕过"。
 * 真正需要保护的数据/接口，必须由后端校验 access token 里的 scope（见 服务器运维手册 §10）。
 */
export function isAdmin(claims) {
  const roles = claims?.roles
  return Array.isArray(roles) && roles.includes('admin')
}
