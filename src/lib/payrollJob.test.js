import test from 'node:test'
import assert from 'node:assert/strict'
import { parts, projects } from '../content.js'
import { explain, fileRecord, isAmount, runJob } from './payrollJob.js'

// The tests have their own data, so you can change the words in content.js freely
const people = [
  { id: '10001', name: 'A', balance: 4200 },
  { id: '10002', name: 'B', balance: 1850 },
  { id: '10003', name: 'C', balance: 9040 },
  { id: '10004', name: 'D', balance: 620 },
]
const payrollFile = [
  { id: '10003', amount: '250.00' },
  { id: '10001', amount: '100.00' },
  { id: '10002', amount: '75.50' },
  { id: '10004', amount: '5O.00' }, // the letter O instead of a zero
  { id: '10009', amount: '40.00' }, // nobody has this number
]

const last = (r) => r.steps.at(-1).code
const change = (i, patch) => payrollFile.map((r, n) => (n === i ? { ...r, ...patch } : r))

test('with the check on, bad records are rejected and the good money is loaded', () => {
  const r = runJob(payrollFile, people, true)
  assert.equal(r.loaded, 3)
  assert.equal(r.sum, 42550)
  assert.deepEqual(r.rejected.map((x) => x.id), ['10004', '10009'])
  assert.equal(last(r), 'MAXCC 0004')
  assert.equal(r.balances['10001'], 430000)
})

test('with the check off, a letter in the amount stops the job with S0C7', () => {
  const r = runJob(payrollFile, people, false)
  assert.equal(r.crash, '5O.00')
  assert.equal(r.loaded, 3)
  assert.equal(last(r), 'S0C7')
  assert.equal(r.steps[3].code, 'NOT RUN')
  assert.match(explain(r), /3 accounts were already updated/)
})

test('with the check off, an unknown person is lost and the totals show it', () => {
  const r = runJob(change(3, { amount: '50.00' }), people, false)
  assert.equal(r.missing, 1)
  assert.match(explain(r), /1 payment is lost/)
})

test('a clean file ends with 0 and loses nothing', () => {
  const clean = change(3, { amount: '50.00' })
  clean[4] = { id: '10004', amount: '40.00' }
  const r = runJob(clean, people, true)
  assert.equal(last(r), 'MAXCC 0000')
  assert.equal(r.loaded, r.read)
  assert.equal(r.balances['10004'], 71000)
})

test('running the job does not change the input', () => {
  const before = JSON.stringify([payrollFile, people])
  runJob(payrollFile, people, true)
  assert.equal(JSON.stringify([payrollFile, people]), before)
})

test('amounts and file records follow PIC 9(5)V99', () => {
  assert.ok(isAmount('99999.99'))
  for (const bad of ['', '-5', '1.234', '123456', '5O.00', '1,000']) assert.equal(isAmount(bad), false, bad)
  assert.equal(fileRecord({ id: '10003', amount: '250.00' }), '100030025000')
  assert.equal(fileRecord({ id: '10002', amount: '75.5' }), '100020007550')
  assert.equal(fileRecord({ id: '10004', amount: '' }), '10004_______')
})

test('every project points to real parts of the system', () => {
  const known = new Set(parts.map((p) => p.id))
  for (const p of projects) for (const t of p.touches) assert.ok(known.has(t), `${p.title}: ${t}`)
})
