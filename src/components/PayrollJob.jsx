import { useEffect, useRef, useState } from 'react'
import { payrollFile, people } from '../content.js'
import { calm } from '../lib/motion.js'
import { explain, fileRecord, isAmount, money, runJob } from '../lib/payrollJob.js'

const lineTime = 300 // milliseconds between two lines of the job log

export default function PayrollJob() {
  const [file, setFile] = useState(payrollFile)
  const [check, setCheck] = useState(true)
  const [report, setReport] = useState(() => runJob(payrollFile, people, true))
  const [log, setLog] = useState(report.steps)
  const [prints, setPrints] = useState(0) // counts the printed reports, so each new one is fed out again
  const timers = useRef([])
  const submitButton = useRef(null)

  const stopTimers = () => timers.current.forEach(clearTimeout)
  useEffect(() => stopTimers, [])

  const change = (i, field, value) => setFile(file.map((r, n) => (n === i ? { ...r, [field]: value } : r)))

  function submit(withCheck) {
    stopTimers()
    const result = runJob(file, people, withCheck)
    if (calm()) {
      setLog(result.steps)
      setReport(result)
      return
    }
    setLog([])
    timers.current = result.steps.map((_, i) => setTimeout(() => setLog(result.steps.slice(0, i + 1)), 180 + i * lineTime))
    timers.current.push(
      setTimeout(() => {
        setReport(result)
        setPrints((n) => n + 1)
      }, 180 + result.steps.length * lineTime),
    )
  }

  function reset() {
    stopTimers()
    const result = runJob(payrollFile, people, true)
    setFile(payrollFile)
    setCheck(true)
    setLog(result.steps)
    setReport(result)
  }

  function repair() {
    setCheck(true)
    submitButton.current.focus()
    submit(true)
  }

  return (
    <section className="room" id="run">
      <div className="in sec">
        <h2>Run a payroll job</h2>
        <p>
          This is a small model of my daily work. A client sends a payroll file, COBOL checks each record, and the money
          goes into retirement accounts. Change an amount or switch the check off, then submit the job. The people and
          amounts are made up, and it runs in your browser, not on a mainframe.
        </p>
        <div className="two">
          <div className="tube">
            <table>
              <thead>
                <tr>
                  <th>Person</th>
                  <th>Amount</th>
                  <th>In the file</th>
                </tr>
              </thead>
              <tbody>
                {file.map((r, i) => (
                  <tr key={i}>
                    <td>
                      <input
                        id={`id${i}`}
                        value={r.id}
                        maxLength={5}
                        inputMode="numeric"
                        autoComplete="off"
                        aria-label={`Record ${i + 1}, person number`}
                        onChange={(e) => change(i, 'id', e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        id={`am${i}`}
                        value={r.amount}
                        maxLength={8}
                        autoComplete="off"
                        aria-label={`Record ${i + 1}, amount`}
                        onChange={(e) => change(i, 'amount', e.target.value)}
                      />
                    </td>
                    <td className={isAmount(r.amount) ? '' : 'badcell'}>{fileRecord(r)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <label className="sw">
              <input type="checkbox" role="switch" id="check" checked={check} onChange={(e) => setCheck(e.target.checked)} />
              <span>Check each record before posting</span>
            </label>
            <div className="act">
              <button className="btn" type="button" id="submit" ref={submitButton} onClick={() => submit(check)}>
                Submit job
              </button>
              <button className="btn line" type="button" id="reset" onClick={reset}>
                Reset
              </button>
            </div>
            <div className="log" id="log">
              {log.map((s) => (
                <div key={s.id} className={s.look}>
                  <b>{s.id}</b>
                  <span>{s.name}</span>
                  <em>{s.code}</em>
                </div>
              ))}
            </div>
          </div>
          <Report key={prints} result={report} fresh={prints > 0} repair={repair} />
        </div>
      </div>
    </section>
  )
}

function Report({ result, fresh, repair }) {
  const crashed = result.crash !== null
  return (
    <div className={fresh ? 'sheet feed' : 'sheet'} id="sheet" role="status">
      <div>
        <h3>Contribution load report</h3>
        <div className="sum">
          <Line name="Records read" value={result.read} />
          <Line name="Loaded" value={result.loaded} />
          <Line name="Money loaded" value={money(result.sum)} />
          {result.rejected.length > 0 && <Line name="Rejected" value={result.rejected.length} red />}
          {result.rejected.map((r, i) => (
            <div key={i} className="d">
              {r.id} {r.why}
            </div>
          ))}
          {result.missing > 0 && <Line name={crashed ? 'Not processed' : 'Missing'} value={result.missing} red />}
        </div>
        <table>
          <thead>
            <tr>
              <th>Account</th>
              <th>Before</th>
              <th>After</th>
            </tr>
          </thead>
          <tbody>
            {people.map((p) => {
              const before = p.balance * 100
              const after = result.balances[p.id]
              return (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{money(before)}</td>
                  <td className={after === before ? '' : 'up'}>{money(after)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="note">{explain(result)}</p>
        {crashed && (
          <button className="btn" type="button" id="fix" onClick={repair}>
            Restore the backup and run with the check on
          </button>
        )}
      </div>
    </div>
  )
}

const Line = ({ name, value, red }) => (
  <div className={red ? 'r' : undefined}>
    <span>{name}</span>
    <span>{value}</span>
  </div>
)
