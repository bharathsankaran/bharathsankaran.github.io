import { useState } from 'react'
import { parts, projects } from '../content.js'
import { smoothly } from '../lib/motion.js'

const drawings = {
  files: (
    <>
      <path d="M16 4h32l12 12v36H16z" />
      <path className="n" d="M48 4v12h12M24 24h28M24 32h28M24 40h18" />
    </>
  ),
  jobs: (
    <>
      <path d="M4 8h60l8 8v34H4z" />
      <path className="k" d="M12 16h4v7h-4zM22 26h4v7h-4zM32 16h4v7h-4zM32 36h4v7h-4zM42 26h4v7h-4zM52 16h4v7h-4zM12 36h4v7h-4zM62 26h4v7h-4zM52 36h4v7h-4z" />
    </>
  ),
  omni: (
    <>
      <path d="M12 12v32c0 4.500 11.600 8 26 8s26-3.500 26-8V12z" />
      <path className="g" d="M13 24c2 4 12 7 25 7s23-3 25-7v9c-2 4-12 7-25 7s-23-3-25-7z" />
      <ellipse cx="38" cy="12" rx="26" ry="8" />
    </>
  ),
  results: (
    <>
      <path d="M8 4h60v48H8z" />
      <path className="g" d="M17 5h42v11H17zM17 27h42v11H17z" />
      <path className="n" d="M17 4v48M59 4v48" />
      <path className="k" d="M11 10h3v3h-3zM11 22h3v3h-3zM11 34h3v3h-3zM11 46h3v3h-3zM62 10h3v3h-3zM62 22h3v3h-3zM62 34h3v3h-3zM62 46h3v3h-3z" />
    </>
  ),
}

export default function Projects() {
  const [part, setPart] = useState(null) // the chosen part, or null for all projects
  const shown = part ? projects.filter((p) => p.touches.includes(part)) : projects
  const pick = (id) => smoothly(() => setPart(id === part ? null : id))

  return (
    <section id="projects">
      <div className="in sec head">
        <h2>Projects</h2>
        <p>This is how a retirement plan gets its data. Pick a part to see which of my projects touch it.</p>
        <ol className="flow" id="flow">
          {parts.map((p) => (
            <li key={p.id}>
              <button type="button" aria-pressed={part === p.id} onClick={() => pick(p.id)}>
                <svg viewBox="0 0 76 58" aria-hidden="true">
                  {drawings[p.id]}
                </svg>
                <b>{p.name}</b>
                <span>{p.text}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="count">
          <span id="count" role="status">
            {part
              ? `${shown.length} of ${projects.length} projects ${shown.length === 1 ? 'touches' : 'touch'} ${parts.find((p) => p.id === part).name}`
              : `All ${projects.length} projects`}
          </span>
          {part && (
            <button type="button" id="all" onClick={() => pick(part)}>
              Show all
            </button>
          )}
        </div>
      </div>
      <div id="jobs">
        {shown.map((p) => (
          <article key={p.title} className="job" style={{ viewTransitionName: `project-${projects.indexOf(p)}` }}>
            <div className="in">
              <div>
                <h3>{p.title}</h3>
                <p className="c">{p.who}</p>
                <p className="c soft">{p.tools}</p>
              </div>
              <div>
                <p className="big">{p.summary}</p>
                {p.points.length > 0 && (
                  <ul>
                    {p.points.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
