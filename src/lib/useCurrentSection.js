import { useEffect, useState } from 'react'

// The id of the section in the middle of the screen, to mark it in the menu
export function useCurrentSection() {
  const [id, setId] = useState('')
  useEffect(() => {
    const watcher = new IntersectionObserver((seen) => seen.forEach((s) => s.isIntersecting && setId(s.target.id)), {
      rootMargin: '-45% 0px -50%',
    })
    document.querySelectorAll('section[id], footer[id]').forEach((s) => watcher.observe(s))
    return () => watcher.disconnect()
  }, [])
  return id
}
