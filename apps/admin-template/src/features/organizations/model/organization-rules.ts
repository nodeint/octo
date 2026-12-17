import { type FieldErrors, readText } from '../../../lib/action';
import type { Organization, OrganizationDraft, OrganizationField } from './organization';

export type OrganizationErrors = FieldErrors<OrganizationField>;

/** What the form sent. The plan only matters when an organization is created. */
export type OrganizationInput = Readonly<{
  name: string
  slug: string
  ownerEmail: string
  planId: string
}>;

const MAX_NAME_LENGTH = 60;
const MIN_SLUG_LENGTH = 3;
const MAX_SLUG_LENGTH = 40;
const SLUG_PATTERN = /^[a-z0-9-]+$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

/** Trims the fields and lowercases the slug and the email; the browser and the server both check what this returns. */
export function normalizeOrganizationInput(input: OrganizationInput): OrganizationInput {
  return {
    name: input.name.trim(),
    slug: input.slug.trim().toLowerCase(),
    ownerEmail: input.ownerEmail.trim().toLowerCase(),
    planId: input.planId.trim(),
  };
}

export function readOrganizationInput(form: FormData): OrganizationInput {
  return normalizeOrganizationInput({
    name: readText(form, 'name'),
    slug: readText(form, 'slug'),
    ownerEmail: readText(form, 'ownerEmail'),
    planId: readText(form, 'planId'),
  });
}

function checkName(name: string): string | undefined {
  if (name === '') {
    return 'Enter a name.';
  }
  return name.length > MAX_NAME_LENGTH ? `Use at most ${MAX_NAME_LENGTH} characters.` : undefined;
}

function checkSlug(slug: string, others: readonly Organization[]): string | undefined {
  if (slug === '') {
    return 'Enter a slug.';
  }
  if (!SLUG_PATTERN.test(slug) || slug.length < MIN_SLUG_LENGTH || slug.length > MAX_SLUG_LENGTH) {
    return `Use ${MIN_SLUG_LENGTH} to ${MAX_SLUG_LENGTH} lowercase letters, digits or hyphens.`;
  }
  return others.some((organization) => organization.slug === slug) ? 'This slug is already taken.' : undefined;
}

function checkOwnerEmail(email: string): string | undefined {
  if (email === '') {
    return 'Enter the owner email address.';
  }
  return EMAIL_PATTERN.test(email) ? undefined : 'Enter a valid email address.';
}

export type OrganizationValidation =
  | Readonly<{ draft: OrganizationDraft, errors: null }>
  | Readonly<{ draft: null, errors: OrganizationErrors }>;

/**
 * Checks a form against the other organizations. Pass `editingId` to leave the organization being edited out of the
 * slug check; without it the form creates one and must name a plan. Whether the plan exists and can be chosen is
 * the billing store's rule.
 */
export function validateOrganizationInput(
  input: OrganizationInput,
  organizations: readonly Organization[],
  editingId?: string,
): OrganizationValidation {
  const name = checkName(input.name);
  const slug = checkSlug(input.slug, organizations.filter((organization) => organization.id !== editingId));
  const ownerEmail = checkOwnerEmail(input.ownerEmail);
  const errors: OrganizationErrors = {
    ...(name === undefined ? {} : { name }),
    ...(slug === undefined ? {} : { slug }),
    ...(ownerEmail === undefined ? {} : { ownerEmail }),
    ...(editingId === undefined && input.planId === '' ? { planId: 'Choose a plan.' } : {}),
  };
  if (Object.keys(errors).length > 0) {
    return { draft: null, errors };
  }
  return { draft: { name: input.name, slug: input.slug, ownerEmail: input.ownerEmail }, errors: null };
}
