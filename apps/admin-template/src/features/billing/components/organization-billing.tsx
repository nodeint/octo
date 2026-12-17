import { Button } from '@workspace/ds/button';
import { Card } from '@workspace/ds/card';
import { Flex } from '@workspace/ds/flex';
import { Stack } from '@workspace/ds/stack';
import { Table } from '@workspace/ds/table';
import { Text } from '@workspace/ds/text';

import type { Plan } from '../../plans/model/plan';
import { formatMoney } from '../../plans/model/plan-money';
import { formatDay } from '../../users/model/user-time';
import type { SubscriptionTarget } from '../hooks/use-subscription-dialogs';
import type { Invoice } from '../model/invoice';
import { BILLING_INTERVAL_LABELS, toAmount } from '../model/subscription';
import { InvoiceStatusBadge } from './invoice-status-badge';
import { SubscriptionStatusBadge } from './subscription-status-badge';

type OrganizationBillingProps = Readonly<{
  subscription: SubscriptionTarget
  plan: Plan
  invoices: readonly Invoice[]
  isBusy: boolean
  onChangePlan: (subscription: SubscriptionTarget) => void
  onCancel: (subscription: SubscriptionTarget) => void
}>;

function Detail({ label, children }: { label: string, children: React.ReactNode }): React.JSX.Element {
  return (
    <Stack gap="xxs">
      <Text variant="caption" emphasis="subtle">{label}</Text>
      {children}
    </Stack>
  );
}

function SubscriptionCard(props: Omit<OrganizationBillingProps, 'invoices'>): React.JSX.Element {
  const { subscription, plan, isBusy, onChangePlan, onCancel } = props;
  const isCanceled = subscription.status === 'canceled';
  return (
    <Card.Root>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Subscription</Card.Title>
          <Card.Description>
            {isCanceled ? 'This subscription is canceled and cannot be changed.' : 'The plan this organization is billed for.'}
          </Card.Description>
        </Card.HeaderContent>
        {isCanceled
          ? null
          : (
              <Card.HeaderAction>
                <Button variant="outline" disabled={isBusy} onClick={() => onChangePlan(subscription)}>Change plan</Button>
                <Button variant="outline" disabled={isBusy} onClick={() => onCancel(subscription)}>Cancel subscription</Button>
              </Card.HeaderAction>
            )}
      </Card.Header>
      <Card.Content>
        <Flex gap="xl" wrap="wrap">
          <Detail label="Plan"><Text>{plan.name}</Text></Detail>
          <Detail label="Status"><SubscriptionStatusBadge status={subscription.status} /></Detail>
          <Detail label="Billing">
            <Text>{`${formatMoney(toAmount(subscription, plan))} ${BILLING_INTERVAL_LABELS[subscription.interval].toLowerCase()}`}</Text>
          </Detail>
          <Detail label={subscription.canceledAt === null ? 'Renews' : 'Canceled'}>
            <Text>{formatDay(subscription.canceledAt ?? subscription.currentPeriodEnd)}</Text>
          </Detail>
        </Flex>
      </Card.Content>
    </Card.Root>
  );
}

function InvoicesCard({ invoices }: Pick<OrganizationBillingProps, 'invoices'>): React.JSX.Element {
  return (
    <Card.Root>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Invoices</Card.Title>
          <Card.Description>{invoices.length === 0 ? 'Nothing has been billed yet.' : 'Newest first.'}</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      {invoices.length === 0
        ? null
        : (
            <Card.Content>
              <Table.Container>
                <Table.Root>
                  <Table.Header>
                    <Table.Row>
                      <Table.Head>Invoice</Table.Head>
                      <Table.Head>Status</Table.Head>
                      <Table.Head>Issued</Table.Head>
                      <Table.Head textAlign="end">Amount</Table.Head>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    {invoices.map((invoice) => (
                      <Table.Row key={invoice.id} bordered="bottom">
                        <Table.Cell>{invoice.number}</Table.Cell>
                        <Table.Cell><InvoiceStatusBadge status={invoice.status} /></Table.Cell>
                        <Table.Cell>{formatDay(invoice.issuedAt)}</Table.Cell>
                        <Table.Cell textAlign="end">{formatMoney(invoice.amount)}</Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              </Table.Container>
            </Card.Content>
          )}
    </Card.Root>
  );
}

/** The Billing tab of an organization: its subscription, with change plan and cancel, and its invoices (AC4, AC6). */
export function OrganizationBilling(props: OrganizationBillingProps): React.JSX.Element {
  return (
    <Stack gap="lg">
      <SubscriptionCard {...props} />
      <InvoicesCard invoices={props.invoices} />
    </Stack>
  );
}
