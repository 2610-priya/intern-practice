// Monthly fee helpers for a sports academy.
//
// A fee is { amount, dueDate, paidOn, status } where amount is in rupees,
// dates are 'YYYY-MM-DD' strings, paidOn is null until it is paid and
// status is 'pending', 'paid' or 'waived'.

export const LATE_FEE = 100

// True when the fee is still unpaid after its due date.
export function isOverdue(fee, today) {
  return fee.status === 'pending' && fee.dueDate < today
}

// What a parent still owes today: every pending fee, plus LATE_FEE for each
// one that is overdue. Paid and waived fees are not owed.
export function totalDue(fees, today) {
  let total = 0
  for (const fee of fees) {
    if (fee.status === 'paid' || fee.status === 'waived') continue
    total += fee.amount
    if (isOverdue(fee, today)) total += LATE_FEE
  }
  return total
}
