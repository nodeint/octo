const CENTS_PER_DOLLAR = 100;
const PRICE_DECIMALS = 2;

const wholeDollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const exactDollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** "$29" or "$29.50" for an amount in cents. */
export function formatMoney(cents: number): string {
  return (cents % CENTS_PER_DOLLAR === 0 ? wholeDollars : exactDollars).format(cents / CENTS_PER_DOLLAR);
}

/** The amount in cents as the text of a price field: "29.50". */
export function toPriceText(cents: number): string {
  return (cents / CENTS_PER_DOLLAR).toFixed(PRICE_DECIMALS);
}

const PRICE_PATTERN = /^\d{1,7}(?:\.\d{1,2})?$/u;

/** Reads a price field in dollars as cents, or `null` when it is not an amount with at most two decimals. */
export function parsePrice(text: string): number | null {
  return PRICE_PATTERN.test(text) ? Math.round(Number(text) * CENTS_PER_DOLLAR) : null;
}
