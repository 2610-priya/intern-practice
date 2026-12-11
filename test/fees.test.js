import { test } from 'node:test'
import assert from 'node:assert/strict'
import { LATE_FEE, isOverdue, totalDue } from '../src/fees.js'

const today = '2027-03-15'
const fee = (amount, dueDate, status = 'pending') => ({ amount, dueDate, paidOn: status === 'paid' ? dueDate : null, status })

test('a fee due today is not overdue yet', () => {
  assert.equal(isOverdue(fee(1500, today), today), false)
})

test('a pending fee due yesterday is overdue', () => {
  assert.equal(isOverdue(fee(1500, '2027-03-14'), today), true)
})

test('paid fees are never overdue', () => {
  assert.equal(isOverdue(fee(1500, '2027-01-10', 'paid'), today), false)
})

test('waived fees are not owed', () => {
  assert.equal(totalDue([fee(1500, '2027-03-20'), fee(2000, '2027-02-10', 'waived')], today), 1500)
})

test('overdue fees add the late fee once each', () => {
  const fees = [fee(1500, '2027-02-10'), fee(1500, '2027-03-10'), fee(1500, '2027-04-10'), fee(1500, '2027-01-10', 'paid')]
  assert.equal(totalDue(fees, today), 4500 + 2 * LATE_FEE)
})

test('nothing owed for an empty list', () => {
  assert.equal(totalDue([], today), 0)
})
