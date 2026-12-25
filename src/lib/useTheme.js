import { useEffect, useState } from 'react'
import { smoothly } from './motion.js'

const dark = '(prefers-color-scheme: dark)'
const current = () => document.documentElement.dataset.theme || (matchMedia(dark).matches ? 'dark' : 'light')

// Light or dark: the visitor's own choice first, then the setting of their device
export function useTheme() {
  const [theme, setTheme] = useState(current)

  useEffect(() => {
    const device = matchMedia(dark)
    const follow = () => setTheme(current())
    device.addEventListener('change', follow)
    return () => device.removeEventListener('change', follow)
  }, [])

  const toggle = () =>
    smoothly(() => {
      const next = theme === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem('theme', next)
      } catch {
        // Some browsers block storage. The choice then lasts for this visit only.
      }
      setTheme(next)
    })

  return [theme, toggle]
}
