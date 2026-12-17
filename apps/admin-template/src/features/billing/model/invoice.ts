export const INVOICE_STATUSES = ['paid', 'open', 'void'] as const;
export type InvoiceStatus = (typeof INVOICE_STATUSES)[number];

export const INVOICE_STATUS_LABELS: Readonly<Record<InvoiceStatus, string>> = {
  paid: 'Paid',
  open: 'Open',
  void: 'Void',
};

export function isInvoiceStatus(value: unknown): value is InvoiceStatus {
  return INVOICE_STATUSES.some((status) => status === value);
}

/** A bill for one period of a subscription. Invoices are only listed; nothing generates, pays or voids them. */
export type Invoice = Readonly<{
  id: string
  /** "INV-0001". */
  number: string
  orgId: string
  subscriptionId: string
  /** Cents. */
  amount: number
  status: InvoiceStatus
  issuedAt: string
}>;
