import { useRef } from 'react'
import { me, resume } from '../content.js'
import CopyButton from './CopyButton.jsx'
import ResumeLink from './ResumeLink.jsx'

const Points = ({ items }) => (
  <ul>
    {items.map((text) => (
      <li key={text}>{text}</li>
    ))}
  </ul>
)

export default function ResumeWindow({ ref }) {
  const text = useRef(null)
  const close = () => ref.current.close()
  return (
    <dialog ref={ref} id="cv" aria-labelledby="cvname" onClick={(e) => e.target === ref.current && close()}>
      <div className="bar">
        <b>Resume</b>
        <div>
          <ResumeLink className="btn">Download PDF</ResumeLink>
          <CopyButton className="btn line" getText={() => text.current.innerText}>
            Copy as text
          </CopyButton>
          <button className="btn line" type="button" onClick={close}>
            Close
          </button>
        </div>
      </div>
      <div className="cv" ref={text}>
        <h2 id="cvname">{me.name}</h2>
        <p>{resume.headline}</p>
        <p>
          {me.email} | {resume.place} |{' '}
          <a href={me.linkedin} target="_blank" rel="noopener">
            {me.linkedin.replace('https://www.', '')}
          </a>
        </p>
        {resume.sections.map((s) => (
          <section key={s.title}>
            <h3>{s.title}</h3>
            {s.text && <p>{s.text}</p>}
            {s.points && <Points items={s.points} />}
            {s.entries?.map((e) => (
              <div key={e.title}>
                <h4>{e.title}</h4>
                <Points items={e.points} />
              </div>
            ))}
          </section>
        ))}
      </div>
    </dialog>
  )
}
