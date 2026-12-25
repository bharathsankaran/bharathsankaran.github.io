import { me } from '../content.js'
import { useCurrentSection } from '../lib/useCurrentSection.js'
import { useTheme } from '../lib/useTheme.js'

const links = [
  ['projects', 'Projects'],
  ['run', 'Run a job'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

export default function Header({ openResume }) {
  const section = useCurrentSection()
  const [theme, toggleTheme] = useTheme()
  const other = theme === 'dark' ? 'light' : 'dark'
  return (
    <header className="nav">
      <div className="in">
        <a className="me" href="#top">
          {me.name}
        </a>
        <nav aria-label="Sections">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={section === id ? 'true' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <button className="theme" type="button" onClick={toggleTheme} aria-label={`Use ${other} colours`} title={`Use ${other} colours`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {theme === 'dark' ? (
              <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.200 4.200l2.100 2.100M17.700 17.700l2.100 2.100M4.200 19.800l2.100-2.100M17.700 6.300l2.100-2.100" />
            ) : (
              <path d="M20.500 14.500A9 9 0 0 1 9.500 3.500a9 9 0 1 0 11 11z" />
            )}
          </svg>
        </button>
        <button className="btn" type="button" onClick={openResume}>
          Resume
        </button>
      </div>
    </header>
  )
}
