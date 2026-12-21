import { type Invoice, INVOICE_STATUS_LABELS } from '../../billing/model/invoice';
import { BILLING_INTERVAL_LABELS, computeMrr, type Subscription, toAmount } from '../../billing/model/subscription';
import { listAllInvoices } from '../../billing/server/invoice-store.server';
import { getBillingStats, listAllSubscriptions } from '../../billing/server/subscription-store.server';
import { listAllOrganizations, listOrganizationNames } from '../../organizations/server/organization-store.server';
import { formatMoney } from '../../plans/model/plan-money';
import { findPlan, listAllPlans } from '../../plans/server/plan-store.server';
import { ROLE_LABELS } from '../../users/model/user';
import { formatDay } from '../../users/model/user-time';
import { listAllUsers } from '../../users/server/user-store.server';
import type { ToolName } from '../model/responses';
import type { ToolResult } from '../model/tool-result';

/** Rows a table shows; its `total` and link cover every match. */
const MAX_ROWS = 10;
const MAX_RECORDS = 5;
const UNKNOWN_ORGANIZATION = 'Unknown organization';

export type Lookup = Readonly<{ name: ToolName, args: Readonly<Record<string, string>>, result: ToolResult }>;

const orgLink = (orgId: string): string => `/admin/organizations/${orgId}`;

/** The three counts of "needs attention", each linking to the list it counts. */
export function lookupAttentionSummary(): Lookup {
  const { pastDue, trialing } = getBillingStats();
  const suspended = listAllOrganizations().filter((organization) => organization.status === 'suspended').length;
  return {
    name: 'get_attention_summary',
    args: {},
    result: {
      type: 'figures',
      figures: [
        { label: 'Past due', value: String(pastDue), to: '/admin/billing?status=past_due' },
        { label: 'Trialing', value: String(trialing), to: '/admin/billing?status=trialing' },
        { label: 'Suspended', value: String(suspended), to: '/admin/organizations?status=suspended' },
      ],
    },
  };
}

/** Organizations that are past due or suspended, by name. */
export function lookupAttentionOrganizations(): Lookup {
  const subscriptions = new Map(listAllSubscriptions().map((subscription) => [subscription.orgId, subscription]));
  const records = listAllOrganizations()
    .flatMap((organization) => {
      const reasons: string[] = [];
      const subscription = subscriptions.get(organization.id);
      if (subscription?.status === 'past_due') {
        reasons.push('Past due');
      }
      if (organization.status === 'suspended') {
        reasons.push('Suspended');
      }
      if (reasons.length === 0 || subscription === undefined) {
        return [];
      }
      const plan = findPlan(subscription.planId);
      const detail = [...reasons, plan?.name ?? 'No plan'].join(' · ');
      return [{ id: organization.id, title: organization.name, detail, to: orgLink(organization.id) }];
    })
    .sort((left, right) => left.title.localeCompare(right.title))
    .slice(0, MAX_RECORDS);
  return {
    name: 'list_attention_organizations',
    args: {},
    result: { type: 'records', title: 'Organizations to look at', records, link: { label: 'All organizations', to: '/admin/organizations' } },
  };
}

export function lookupPastDueSubscriptions(): Lookup {
  const names = listOrganizationNames();
  const matching = listAllSubscriptions()
    .filter((subscription) => subscription.status === 'past_due')
    .map((subscription) => ({ subscription, orgName: names.get(subscription.orgId) ?? UNKNOWN_ORGANIZATION }))
    .sort((left, right) => left.orgName.localeCompare(right.orgName));
  const rows = matching.slice(0, MAX_ROWS).map(({ subscription, orgName }) => {
    const plan = findPlan(subscription.planId);
    return [
      { text: orgName, to: orgLink(subscription.orgId) },
      { text: plan?.name ?? 'Unknown plan' },
      { text: BILLING_INTERVAL_LABELS[subscription.interval] },
      { text: plan === undefined ? '—' : formatMoney(toAmount(subscription, plan)) },
      { text: formatDay(subscription.currentPeriodEnd) },
    ];
  });
  return {
    name: 'list_past_due_subscriptions',
    args: { status: 'past_due' },
    result: {
      type: 'table',
      title: 'Past-due subscriptions',
      columns: [{ label: 'Organization' }, { label: 'Plan' }, { label: 'Billing' }, { label: 'Amount', align: 'end' }, { label: 'Period ends' }],
      rows,
      total: matching.length,
      link: { label: 'Open subscriptions', to: '/admin/billing?status=past_due' },
    },
  };
}

function subscriptionsOf(subscriptions: readonly Subscription[], planId: string): readonly Subscription[] {
  return subscriptions.filter((subscription) => subscription.planId === planId);
}

export function lookupMrrByPlan(): Lookup {
  const subscriptions = listAllSubscriptions();
  const points = listAllPlans()
    .map((plan) => ({
      key: plan.id,
      label: plan.name,
      value: computeMrr(subscriptionsOf(subscriptions, plan.id), findPlan),
    }))
    .filter((point) => point.value > 0)
    .sort((left, right) => right.value - left.value);
  return {
    name: 'get_mrr_by_plan',
    args: {},
    result: {
      type: 'chart',
      title: 'MRR by plan',
      points,
      total: getBillingStats().mrr,
      link: { label: 'Open subscriptions', to: '/admin/billing' },
    },
  };
}

function toInvoiceRow(invoice: Invoice, names: ReadonlyMap<string, string>): readonly { text: string, to?: string }[] {
  return [
    { text: invoice.number },
    { text: names.get(invoice.orgId) ?? UNKNOWN_ORGANIZATION, to: orgLink(invoice.orgId) },
    { text: formatMoney(invoice.amount) },
    { text: formatDay(invoice.issuedAt) },
    { text: INVOICE_STATUS_LABELS[invoice.status] },
  ];
}

function byNewest(left: Invoice, right: Invoice): number {
  return Date.parse(right.issuedAt) - Date.parse(left.issuedAt) || right.number.localeCompare(left.number);
}

export function lookupOpenInvoices(): Lookup {
  const names = listOrganizationNames();
  const matching = listAllInvoices()
    .filter((invoice) => invoice.status === 'open')
    .sort(byNewest);
  return {
    name: 'list_open_invoices',
    args: { status: 'open' },
    result: {
      type: 'table',
      title: 'Open invoices',
      columns: [{ label: 'Invoice' }, { label: 'Organization' }, { label: 'Amount', align: 'end' }, { label: 'Issued' }, { label: 'Status' }],
      rows: matching.slice(0, MAX_ROWS).map((invoice) => toInvoiceRow(invoice, names)),
      total: matching.length,
      link: { label: 'Open invoices', to: '/admin/invoices?status=open' },
    },
  };
}

export function lookupPendingInvitations(): Lookup {
  const matching = listAllUsers()
    .filter((user) => user.status === 'invited')
    .sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt));
  return {
    name: 'list_pending_invitations',
    args: { status: 'invited' },
    result: {
      type: 'table',
      title: 'Pending invitations',
      columns: [{ label: 'Name' }, { label: 'Email' }, { label: 'Role' }, { label: 'Invited' }],
      rows: matching.slice(0, MAX_ROWS).map((user) => [
        { text: user.name },
        { text: user.email },
        { text: ROLE_LABELS[user.role] },
        { text: formatDay(user.createdAt) },
      ]),
      total: matching.length,
      link: { label: 'Open users', to: '/admin/users?status=invited' },
    },
  };
}
