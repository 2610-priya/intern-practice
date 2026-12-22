// Monthly fee helpers for a sports academy.
//
// A fee is { amount, dueDate, paidOn, status } where amount is in rupees,
// dates are 'YYYY-MM-DD' strings, paidOn is null until it is paid and
// status is 'pending', 'paid' or 'waived'.

// True when the fee is still unpaid after its due date.
export const LATE_FEE = 100

export function isOverdue(fee, today) {
  return fee.status === 'pending' && fee.dueDate < today
}

export function totalDue(fees, today) {
  let total = 0

  for (const fee of fees) {
    if (fee.status === 'pending') {
      total += fee.amount

      if (isOverdue(fee, today)) {
        total += LATE_FEE
      }
    }
  }

  return total
}