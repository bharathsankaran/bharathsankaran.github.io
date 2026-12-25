import { Fragment, useEffect, useRef, useState } from 'react'
import { screens } from '../content.js'
import { calm } from '../lib/motion.js'

const dots = '. '.repeat(30)
const between = (n) => Math.max(0, Math.min(100, n))

// One record drawn twice: a green screen on the left of the handle, a modern page on the right.
// x is the place of the handle, in percent of the width.
export default function TwoScreens() {
  const [page, setPage] = useState(0)
  const [typed, setTyped] = useState('1')
  const [invalid, setInvalid] = useState(false)
  const [mode, setMode] = useState('both') // both, old, new, or free after a drag
  const [gliding, setGliding] = useState(() => !calm())
  const [x, setX] = useState(() => (calm() ? 43 : 96))
  const box = useRef(null)
  const firstValue = useRef(null)
  const screen = screens[page]

  // The place between the labels and the values, so both halves can be read together
  function middle() {
    const b = box.current.getBoundingClientRect()
    const v = firstValue.current.getBoundingClientRect()
    return between(((v.left - 9 - b.left) / b.width) * 100)
  }

  // On the first visit the handle slides in once, to show that it moves
  useEffect(() => {
    if (!gliding) return
    const frame = requestAnimationFrame(() => mode === 'both' && setX(middle()))
    const stop = setTimeout(() => setGliding(false), 1600)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(stop)
    }
  }, [gliding, mode])

  useEffect(() => {
    if (mode !== 'both' || gliding) return
    const watcher = new ResizeObserver(() => setX(middle()))
    watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [mode, gliding])

  function show(next) {
    const n = (next + screens.length) % screens.length
    setPage(n)
    setTyped(String(n + 1))
    setInvalid(false)
  }

  function enter(e) {
    if (e.key !== 'Enter') return
    const text = typed.trim().toLowerCase().replace(/^=/, '')
    const byName = text ? screens.findIndex((s) => s.name.toLowerCase().startsWith(text)) : -1
    if (/^[1-5]$/.test(text)) show(text - 1)
    else if (byName >= 0) show(byName)
    else setInvalid(true)
    e.target.select()
  }

  function choose(next) {
    setMode(next)
    if (!calm()) setGliding(true)
    setX(next === 'old' ? 100 : next === 'new' ? 0 : middle())
  }

  function moveTo(value) {
    setGliding(false)
    setMode('free')
    setX(between(value))
  }

  function drag(e) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const b = box.current.getBoundingClientRect()
    moveTo(((e.clientX - b.left) / b.width) * 100)
  }

  function keys(e) {
    const next = { ArrowLeft: x - 5, ArrowDown: x - 5, ArrowRight: x + 5, ArrowUp: x + 5, Home: 0, End: 100 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    moveTo(next)
  }

  const where = x > 88 ? 'Green screen' : x < 12 ? 'Modern page' : `Both, ${Math.round(x)}% green screen`

  return (
    <figure>
      <div className={gliding ? 'dev glide' : 'dev'} id="dev" ref={box} style={{ '--x': `${x}%` }}>
        <div className="old" id="old" inert={x < 16}>
          <div className={invalid ? 't bad' : 't'} role="status">
            {invalid ? 'Invalid option' : `Developer ${screen.name}`}
          </div>
          <div />
          <label className="l" htmlFor="opt">
            Option ===&gt;
            <input
              id="opt"
              inputMode="numeric"
              maxLength={8}
              autoComplete="off"
              aria-label="Type 1 to 5 and press Enter"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onFocus={(e) => e.target.select()}
              onKeyDown={enter}
            />
          </label>
          <div />
          {screen.rows.map(([label, value]) => (
            <Fragment key={label}>
              <div className="l" aria-hidden="true">
                {label}
                <i>{dots}</i>
              </div>
              <div className="v" aria-hidden="true">
                {value}
              </div>
            </Fragment>
          ))}
          <div className="l">
            <button type="button" onClick={() => show(page - 1)}>
              F7=Back
            </button>
          </div>
          <div>
            <button type="button" onClick={() => show(page + 1)}>
              F8=Next
            </button>
          </div>
        </div>

        <div className="new" id="new" inert={x > 84}>
          <div />
          <div className="t">{screen.name}</div>
          <div className="l">Go to</div>
          <div>
            <select id="pick" aria-label="Choose a page" value={page} onChange={(e) => show(+e.target.value)}>
              {screens.map((s, i) => (
                <option key={s.name} value={i}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          {screen.rows.map(([label, value], i) => (
            <Fragment key={label}>
              <div className="l">{label}</div>
              <div className="v" ref={i === 0 ? firstValue : null}>
                {value}
              </div>
            </Fragment>
          ))}
          <div />
          <div className="k">
            <button type="button" onClick={() => show(page - 1)}>
              Back
            </button>
            <button type="button" onClick={() => show(page + 1)}>
              Next
            </button>
          </div>
        </div>

        <div
          className="cut"
          id="cut"
          role="slider"
          tabIndex={0}
          aria-label="Change between the green screen and the modern page"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(x)}
          aria-valuetext={where}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={drag}
          onKeyDown={keys}
        />
      </div>

      <figcaption>
        <p>
          <span className="small">Drag the red handle. The data stays the same and only the screen changes. </span>
          You can also type 1 to 5 after the arrow and press Enter.
        </p>
        <div className="seg" id="seg" role="group" aria-label="Screen style">
          {[
            ['old', 'Green screen'],
            ['both', 'Both'],
            ['new', 'Modern'],
          ].map(([id, label]) => (
            <button key={id} type="button" aria-pressed={mode === id} onClick={() => choose(id)}>
              {label}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  )
}
