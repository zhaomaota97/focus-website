// 三端平台图标（路径还原自原站点）
const PATHS = {
  web: 'M12 2a10 10 0 100 20 10 10 0 000-20zm0 2c1.7 0 3.3 2.5 3.8 6H8.2C8.7 6.5 10.3 4 12 4zm-5.9 6H8c-.1 1-.1 2 0 4H6.1a8 8 0 010-4zm1.9 6h7.9c-.5 3.5-2.1 6-3.9 6s-3.5-2.5-4-6zm8.1-2c.1-2 .1-3 0-4h1.9a8 8 0 010 4H16.1z',
  android:
    'M17.5 10a1.5 1.5 0 011.5 1.5v5a1.5 1.5 0 01-3 0v-5a1.5 1.5 0 011.5-1.5zm-11 0A1.5 1.5 0 018 11.5v5a1.5 1.5 0 01-3 0v-5A1.5 1.5 0 016.5 10zM8 11h8v7a1 1 0 01-1 1h-1v2a1.5 1.5 0 01-3 0v-2h-1v2a1.5 1.5 0 01-3 0v-2H9a1 1 0 01-1-1v-7zm7.6-6.8l1-1.6a.3.3 0 10-.5-.3l-1 1.7a6 6 0 00-5.2 0l-1-1.7a.3.3 0 10-.5.3l1 1.6A5.5 5.5 0 007 10h10a5.5 5.5 0 00-1.4-5.8z',
  windows:
    'M3 5.5L11 4.3v7.2H3V5.5zm0 13v-6h8v7.2L3 18.5zM12 4.1L21 3v8.5h-9V4.1zm0 15.8v-8.4h9V21l-9-1.1z',
}

export const PLATFORM_LABEL = { web: 'Web', android: 'Android', windows: 'Windows' }

export function PlatformIcon({ type, size = 14, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={PATHS[type]} />
    </svg>
  )
}
