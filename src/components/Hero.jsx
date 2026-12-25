import { me } from '../content.js'
import { bigLetters } from '../lib/bigLetters.js'
import ResumeLink from './ResumeLink.jsx'
import TwoScreens from './TwoScreens.jsx'

const banner = bigLetters(me.bigName)
const columns = Math.max(...banner.split('\n').map((line) => line.length))

export default function Hero() {
  // Keep the last two parts of the name on one line: "Sankaran J"
  const name = me.name.replace(/ (\S+)$/, '\u00a0$1')
  return (
    <section className="hero" id="intro">
      <div className="banner" style={{ '--columns': columns }} aria-hidden="true">
        <pre className="in">{banner}</pre>
      </div>
      <div className="in lead">
        <div>
          <h1>
            {name}, {me.role}
          </h1>
          <p>{me.intro}</p>
          <div className="go">
            <a className="btn" href="#projects">
              See my projects
            </a>
            <ResumeLink className="btn line">Download resume (PDF)</ResumeLink>
          </div>
          <p className="note hint">
            Drag the red handle. The data stays the same and only the screen changes. That is modernization.
            <svg viewBox="0 0 120 40" aria-hidden="true">
              <path d="M3 24c34-14 70-15 108-5M99 7l13 12-14 10" />
            </svg>
          </p>
        </div>
        <TwoScreens />
      </div>
    </section>
  )
}
