import { type FieldErrors, readText } from '../../../lib/action';
import type { Plan, PlanDraft, PlanDraftField } from './plan';
import { parsePrice } from './plan-money';

export type PlanErrors = FieldErrors<PlanDraftField>;

/** What the form sent, as text; {@link validatePlanInput} turns it into a draft or into errors. */
export type PlanInput = Readonly<{
  name: string
  description: string
  monthlyPrice: string
  yearlyPrice: string
  seatLimit: string
  features: string
}>;

const MONTHS_PER_YEAR = 12;
const MAX_NAME_LENGTH = 40;
const MAX_DESCRIPTION_LENGTH = 160;
const MAX_SEAT_LIMIT = 100_000;
const MAX_FEATURES = 12;

/** Trims the text fields; the browser and the server both check what this returns. */
export function normalizePlanInput(input: PlanInput): PlanInput {
  return {
    name: input.name.trim(),
    description: input.description.trim(),
    monthlyPrice: input.monthlyPrice.trim(),
    yearlyPrice: input.yearlyPrice.trim(),
    seatLimit: input.seatLimit.trim(),
    features: input.features,
  };
}

export function readPlanInput(form: FormData): PlanInput {
  return normalizePlanInput({
    name: readText(form, 'name'),
    description: readText(form, 'description'),
    monthlyPrice: readText(form, 'monthlyPrice'),
    yearlyPrice: readText(form, 'yearlyPrice'),
    seatLimit: readText(form, 'seatLimit'),
    features: readText(form, 'features'),
  });
}

/** One feature per line; blank lines are dropped. */
function splitFeatures(text: string): string[] {
  return text.split('\n').map((line) => line.trim()).filter((line) => line !== '');
}

function checkSeatLimit(text: string): { seatLimit: number | null, error?: string } {
  if (text === '') {
    return { seatLimit: null };
  }
  const seatLimit = Number(text);
  const isValid = /^\d+$/u.test(text) && seatLimit >= 1 && seatLimit <= MAX_SEAT_LIMIT;
  return isValid
    ? { seatLimit }
    : { seatLimit: null, error: `Enter a whole number from 1 to ${MAX_SEAT_LIMIT}, or leave it empty for unlimited.` };
}

type PriceCheck = Readonly<{ monthly: number | null, yearly: number | null, errors: PlanErrors }>;

/** D9: a yearly price above twelve months of the monthly price is a mistake, not a discount. */
function checkPrices(input: PlanInput): PriceCheck {
  const monthly = parsePrice(input.monthlyPrice);
  const yearly = parsePrice(input.yearlyPrice);
  const errors: { monthlyPrice?: string, yearlyPrice?: string } = {};
  if (monthly === null) {
    errors.monthlyPrice = 'Enter a price in dollars, such as 29 or 29.50.';
  }
  if (yearly === null) {
    errors.yearlyPrice = 'Enter a price in dollars, such as 290 or 290.50.';
  } else if (monthly !== null && yearly > monthly * MONTHS_PER_YEAR) {
    errors.yearlyPrice = 'The yearly price cannot be more than 12 times the monthly price.';
  }
  return { monthly, yearly, errors };
}

function checkName(name: string, others: readonly Plan[]): string | undefined {
  if (name === '') {
    return 'Enter a name.';
  }
  if (name.length > MAX_NAME_LENGTH) {
    return `Use at most ${MAX_NAME_LENGTH} characters.`;
  }
  const key = name.toLowerCase();
  return others.some((plan) => plan.name.toLowerCase() === key) ? 'A plan with this name already exists.' : undefined;
}

function checkDescription(description: string): string | undefined {
  if (description === '') {
    return 'Enter a description.';
  }
  return description.length > MAX_DESCRIPTION_LENGTH ? `Use at most ${MAX_DESCRIPTION_LENGTH} characters.` : undefined;
}

export type PlanValidation =
  | Readonly<{ draft: PlanDraft, errors: null }>
  | Readonly<{ draft: null, errors: PlanErrors }>;

/** Checks a form against the other plans. Pass `editingId` to leave the plan being edited out of the name check. */
export function validatePlanInput(input: PlanInput, plans: readonly Plan[], editingId?: string): PlanValidation {
  const prices = checkPrices(input);
  const seats = checkSeatLimit(input.seatLimit);
  const features = splitFeatures(input.features);
  const name = checkName(input.name, plans.filter((plan) => plan.id !== editingId));
  const description = checkDescription(input.description);
  const errors: PlanErrors = {
    ...(name === undefined ? {} : { name }),
    ...(description === undefined ? {} : { description }),
    ...prices.errors,
    ...(seats.error === undefined ? {} : { seatLimit: seats.error }),
    ...(features.length > MAX_FEATURES ? { features: `List at most ${MAX_FEATURES} features.` } : {}),
  };
  if (Object.keys(errors).length > 0 || prices.monthly === null || prices.yearly === null) {
    return { draft: null, errors };
  }
  const draft: PlanDraft = {
    name: input.name,
    description: input.description,
    monthlyPrice: prices.monthly,
    yearlyPrice: prices.yearly,
    seatLimit: seats.seatLimit,
    features,
  };
  return { draft, errors: null };
}

/** Why `plan` cannot be archived, or `null` when it can. Only the last active plan is protected (D8). */
export function explainBlockedArchive(plans: readonly Plan[], plan: Plan): string | null {
  const isOnlyActive = plan.status === 'active' && plans.every((other) => other.id === plan.id || other.status !== 'active');
  return isOnlyActive ? 'At least one plan must stay active.' : null;
}
