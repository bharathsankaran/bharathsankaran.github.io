// A small model of a payroll batch job. No screen code here, so it is easy to test.
// Money is kept in cents, the way COBOL keeps it in whole numbers, to avoid rounding errors.

export const isAmount = (text) => /^\d{1,5}(\.\d{1,2})?$/.test(text.trim())
export const toCents = (text) => Math.round(parseFloat(text) * 100)
export const money = (cents) =>
  (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// The record as it sits in the file: PIC X(5) for the person, PIC 9(5)V99 for the amount
export function fileRecord({ id, amount }) {
  const [whole, part = ''] = amount.trim().toUpperCase().replace(/[, ]/g, '').split('.')
  const digits = whole || part ? whole.padStart(5, '0').slice(-5) + part.padEnd(2, '0').slice(0, 2) : '_______'
  return id.padEnd(5, '_') + digits
}

export function runJob(file, people, check) {
  const balances = Object.fromEntries(people.map((p) => [p.id, p.balance * 100]))
  const result = { read: file.length, loaded: 0, sum: 0, rejected: [], lost: [], crash: null, balances }

  // STEP010: sort by person
  let records = file.map((r) => ({ id: r.id.trim(), amount: r.amount.trim() })).sort((a, b) => a.id.localeCompare(b.id, 'en'))

  // STEP020: check every record, if the check is on
  if (check) {
    records = records.filter(({ id, amount }) => {
      let why = ''
      if (!isAmount(amount)) why = `${/[a-z]/i.test(amount) ? 'letter in the amount' : 'amount is not valid'}: ${amount || 'blank'}`
      else if (!(id in balances)) why = 'no such person'
      if (why) result.rejected.push({ id: id || 'blank', why })
      return !why
    })
  }

  // STEP030: post the money. Bad data stops the program, just as S0C7 does on a mainframe
  for (const { id, amount } of records) {
    if (!isAmount(amount)) {
      result.crash = amount || 'blank'
      break
    }
    if (!(id in balances)) {
      result.lost.push(id)
      continue
    }
    balances[id] += toCents(amount)
    result.sum += toCents(amount)
    result.loaded += 1
  }

  const crashed = result.crash !== null
  const warned = result.rejected.length > 0
  result.missing = result.read - result.loaded - result.rejected.length
  result.steps = [
    { id: 'STEP010', name: 'Sort by person', code: 'RC 0000', look: '' },
    check
      ? { id: 'STEP020', name: 'Check the records', code: warned ? 'RC 0004' : 'RC 0000', look: warned ? 'warn' : '' }
      : { id: 'STEP020', name: 'Check the records', code: 'NOT RUN', look: 'off' },
    { id: 'STEP030', name: 'Post the money', code: crashed ? 'ABEND S0C7' : 'RC 0000', look: crashed ? 'fail' : '' },
    crashed
      ? { id: 'STEP040', name: 'Send feedback file', code: 'NOT RUN', look: 'off' }
      : { id: 'STEP040', name: 'Send feedback file', code: 'RC 0000', look: '' },
    { id: 'JOB', name: 'Ended', code: crashed ? 'S0C7' : warned ? 'MAXCC 0004' : 'MAXCC 0000', look: crashed ? 'fail' : warned ? 'warn' : '' },
  ]
  return result
}

const some = (n, one, many) => `${n} ${n === 1 ? one : many}`

// The red-pen note: what happened, in plain words
export function explain(r) {
  if (r.crash !== null) {
    const letterO = /o/i.test(r.crash) ? ' That is a letter O, not a zero.' : ''
    const twice = r.loaded
      ? ` ${some(r.loaded, 'account was', 'accounts were')} already updated. If someone runs the whole job again now, the same money goes in twice.`
      : ''
    return `S0C7 means the program tried to add “${r.crash}” to an account.${letterO} A mainframe cannot do sums with bad data, so the job stopped.${twice}`
  }
  if (r.lost.length) {
    return `Read ${r.read}, but loaded ${r.loaded}. ${some(r.missing, 'payment is', 'payments are')} lost and nobody was told. This is why the totals must match.`
  }
  if (r.rejected.length) {
    return `RC 4 means the job finished with a warning. The good money is loaded, and ${some(r.rejected.length, 'record waits', 'records wait')} for a person to correct.`
  }
  return 'Every step ended with 0. Read and loaded match, so no payment is lost.'
}
