// lib/payment.js
// Checkout payment options, shared by the checkout page and the order API. The server builds the payment
// label and Pay in 4 schedule itself, so nothing a browser sends can put its own wording into an order email.
// Pure functions only (no imports) so both sides agree.

export const PAYMENT_RAILS = {
  'bank-transfer': { label: 'Direct Bank Transfer (Osko / Fast EFT)', methodId: 'bank-transfer' },
  'pay-id': { label: 'Australian PayID Instant Settlement', methodId: 'pay-id' },
  crypto: { label: 'Bitcoin (BTC) / Tether (USDT) (10% Instant Rebate Applied)', methodId: 'crypto-BTC' },
};

const dollars = (n) => `$${n.toLocaleString('en-AU')}`;

/** Last day of each of the next `count` months, on the Queensland calendar. */
export function monthEndDates(count = 3, now = new Date()) {
  const brisbane = new Date(now.getTime() + 10 * 60 * 60 * 1000); // AEST, no daylight saving
  return Array.from({ length: count }, (_, i) =>
    new Date(Date.UTC(brisbane.getUTCFullYear(), brisbane.getUTCMonth() + i + 2, 0))
      .toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
  );
}

/** Four whole-dollar splits that always add up to the total (the last one absorbs the rounding). */
export function splitInFour(total) {
  const each = Math.round(total / 4);
  return { each, last: total - each * 3 };
}

export function buildPayment({ rail, plan, total, now = new Date() }) {
  const railKey = Object.hasOwn(PAYMENT_RAILS, rail) ? rail : 'bank-transfer';
  const { label: railLabel, methodId } = PAYMENT_RAILS[railKey];
  const isPayIn4 = plan === 'pay-in-4';
  let installmentPlan = null;
  if (isPayIn4) {
    const { each, last } = splitInFour(total);
    const dates = monthEndDates(3, now);
    installmentPlan = {
      type: 'pay-in-4',
      rail: railKey,
      railLabel,
      firstInstallment: each,
      monthlyInstallment: each,
      finalInstallment: last,
      schedule: [
        { split: 1, label: '1st Installment (Due Today)', dueDate: 'Due Today', amount: each },
        ...dates.map((d, i) => ({ split: i + 2, label: `${['2nd', '3rd', '4th'][i]} Installment (${d})`, dueDate: d, amount: i === 2 ? last : each })),
      ],
    };
  }
  return {
    paymentRail: railKey,
    paymentMethodId: methodId,
    paymentSchedule: isPayIn4 ? 'pay-in-4' : 'full',
    isPayIn4,
    installmentPlan,
    paymentMethod: isPayIn4
      ? `${railLabel} [Commercial Pay in 4 Plan: ${dollars(installmentPlan.firstInstallment)} Due Today · Remaining 3 Monthly at Month-End]`
      : `${railLabel} [Pay in Full: ${dollars(total)}]`,
  };
}
