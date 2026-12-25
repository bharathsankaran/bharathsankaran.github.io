import { flushSync } from 'react-dom'

// Visitors can ask their device for less movement. Then nothing on the site moves by itself.
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Let the browser draw a smooth change between the old and the new screen, where it can
export function smoothly(change) {
  if (!document.startViewTransition || calm()) change()
  else document.startViewTransition(() => flushSync(change))
}
