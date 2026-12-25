import { useEffect, useRef, useState } from 'react'

// getText is a function, so the text is read at the moment of the click
export default function CopyButton({ getText, className = 'btn', children }) {
  const [message, setMessage] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(getText())
      setMessage('Copied')
    } catch {
      setMessage('Select the text to copy it')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(''), 2200)
  }

  return (
    <button className={className} type="button" onClick={copy}>
      <span aria-live="polite">{message || children}</span>
    </button>
  )
}
