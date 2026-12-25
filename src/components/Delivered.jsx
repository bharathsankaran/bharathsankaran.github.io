import { facts, requests, taskHours } from '../content.js'

// A chart the way a line printer drew it: one X for one request, or for one hour
function Plot({ rows }) {
  return (
    <div className="plot mono">
      {rows.map(([label, count, text]) => (
        <div key={label}>
          <b>{label}</b>
          <span aria-hidden="true">{'X'.repeat(count)}</span>
          <em>{text}</em>
        </div>
      ))}
    </div>
  )
}

export default function Delivered() {
  const total = requests.reduce((sum, r) => sum + r.count, 0)
  const saved = Math.round((1 - taskHours.now / taskHours.before) * 100)
  return (
    <section className="done" id="work">
      <div className="in sec">
        <h2>What I have delivered</h2>
        <div className="charts">
          <div>
            <h3>
              <span className="ring">
                {total}
                <svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M58 5C26 1 5 14 6 32c1 17 24 25 50 23 26-2 40-13 38-28C92 12 68 3 38 9"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>{' '}
              client requests, from start to finish
            </h3>
            <Plot rows={requests.map((r) => [r.year, r.count, r.count])} />
            <p>
              Each X is one client enhancement request. I did the analysis, code, unit tests, review, release and the
              checks after it went live.
            </p>
          </div>
          <div>
            <h3>
              A typical task now takes {taskHours.now} hours, not {taskHours.before}
            </h3>
            <Plot
              rows={[
                ['Before', taskHours.before, `${taskHours.before} hours`],
                ['Now', taskHours.now, `${taskHours.now} hours`],
              ]}
            />
            <p>Each X is one hour. I use GitHub Copilot for the repeated work, and that saves about {saved}% of the time.</p>
          </div>
        </div>
      </div>
      <div className="facts">
        <div className="in">
          {facts.map((f) => (
            <div key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
