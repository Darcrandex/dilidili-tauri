import { EStorageKey } from '@/const/enums'
import { useAtom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'
import { useEffect } from 'react'

export type ThemeMode = 'light' | 'dark'

const themeAtom = atomWithStorage<ThemeMode>(EStorageKey.Theme, 'light')

export function getStoredTheme(): ThemeMode {
  const storedTheme = localStorage.getItem(EStorageKey.Theme)

  if (!storedTheme) return 'light'

  try {
    return JSON.parse(storedTheme) === 'dark' ? 'dark' : 'light'
  } catch {
    return storedTheme === 'dark' ? 'dark' : 'light'
  }
}

export function applyTheme(theme: ThemeMode) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
}

export function useTheme() {
  const [theme, setTheme] = useAtom(themeAtom)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  return [theme, setTheme] as const
}
