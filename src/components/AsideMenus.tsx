/**
 * @name AsideMenus
 * @description
 * @author darcrand
 */

import { useTheme } from '@/stores/theme'
import { cls } from '@/utils/cls'
import {
  HomeOutlined,
  InfoCircleOutlined,
  MoonOutlined,
  SettingOutlined,
  SmileOutlined,
  SunOutlined,
} from '@ant-design/icons'
import { NavLink } from 'react-router'

const menus = [
  { to: '/home', title: '首页', icon: <HomeOutlined /> },
  { to: '/mine', title: '我的', icon: <SmileOutlined /> },
  { to: '/settings', title: '设置', icon: <SettingOutlined /> },
  { to: '/about', title: '关于', icon: <InfoCircleOutlined /> },
]

export default function AsideMenus() {
  const [theme, setTheme] = useTheme()
  const isDark = theme === 'dark'
  const nextThemeLabel = isDark ? '明亮' : '暗黑'

  return (
    <>
      <aside className='flex shrink-0 flex-col border-r border-gray-200 bg-white dark:border-neutral-800 dark:bg-[#141414]'>
        <nav className='mt-4'>
          {menus.map((v) => (
            <NavLink
              key={v.to}
              to={v.to}
              replace
              className={({ isActive }) =>
                cls(
                  'flex flex-col items-center justify-center p-4 text-lg transition-all',
                  isActive
                    ? '!text-primary'
                    : 'hover:!text-primary/70 !text-gray-500 hover:!bg-gray-50 dark:!text-gray-400 dark:hover:!bg-neutral-900',
                )
              }
            >
              {v.icon}
              <span className='mt-2 text-xs'>{v.title}</span>
            </NavLink>
          ))}
        </nav>

        <button
          type='button'
          title={`切换到${nextThemeLabel}主题`}
          aria-label={`切换到${nextThemeLabel}主题`}
          aria-pressed={isDark}
          className='hover:text-primary mt-auto flex cursor-pointer flex-col items-center justify-center border-t border-gray-200 p-4 text-lg text-gray-500 transition-colors hover:bg-gray-50 dark:border-neutral-800 dark:text-gray-400 dark:hover:bg-neutral-900'
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
        >
          {isDark ? <SunOutlined /> : <MoonOutlined />}
          <span className='mt-2 text-xs'>{nextThemeLabel}</span>
        </button>
      </aside>
    </>
  )
}
