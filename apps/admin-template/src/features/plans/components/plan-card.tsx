import { Badge } from '@workspace/ds/badge';
import { Card } from '@workspace/ds/card';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { RowActionsMenu } from '../../../components/row-actions-menu';
import { type Plan, PLAN_STATUS_LABELS } from '../model/plan';
import { formatMoney } from '../model/plan-money';

type PlanCardProps = Readonly<{
  plan: Plan
  subscriberCount: number
  isBusy: boolean
  onEdit: (plan: Plan) => void
  onSetArchived: (plan: Plan, isArchived: boolean) => void
}>;

function PlanActionsMenu({ plan, isBusy, onEdit, onSetArchived }: PlanCardProps): React.JSX.Element {
  const isArchived = plan.status === 'archived';
  return (
    <RowActionsMenu
      subject={plan.name}
      disabled={isBusy}
      actions={[
        { label: 'Edit plan', onSelect: () => onEdit(plan) },
        { label: isArchived ? 'Unarchive plan' : 'Archive plan', onSelect: () => onSetArchived(plan, !isArchived) },
      ]}
    />
  );
}

function formatSubscribers(count: number): string {
  return count === 1 ? '1 subscriber' : `${count} subscribers`;
}

function Price({ cents, unit }: { cents: number, unit: string }): React.JSX.Element {
  return (
    <Stack gap="0">
      <Text variant="title-lg" numeric>{formatMoney(cents)}</Text>
      <Text variant="caption" emphasis="subtle">{unit}</Text>
    </Stack>
  );
}

/** One plan: its prices, seat limit, features and status, with a menu to edit or archive it. */
export function PlanCard(props: PlanCardProps): React.JSX.Element {
  const { plan, subscriberCount } = props;
  return (
    <Card.Root>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>{plan.name}</Card.Title>
          <Card.Description>{plan.description}</Card.Description>
        </Card.HeaderContent>
        <Card.HeaderAction>
          <Badge tone={plan.status === 'active' ? 'success' : 'base'} emphasis="solid-subtle">
            {PLAN_STATUS_LABELS[plan.status]}
          </Badge>
          <PlanActionsMenu {...props} />
        </Card.HeaderAction>
      </Card.Header>
      <Card.Content>
        <Stack gap="md">
          <Flex gap="xl">
            <Price cents={plan.monthlyPrice} unit="per month" />
            <Price cents={plan.yearlyPrice} unit="per year" />
          </Flex>
          <Text variant="body-sm">
            {plan.seatLimit === null ? 'Unlimited seats' : `Up to ${plan.seatLimit} seats`}
          </Text>
          <Text variant="body-sm" emphasis="subtle">{formatSubscribers(subscriberCount)}</Text>
          <Stack gap="xs">
            {plan.features.map((feature) => (
              <Flex key={feature} gap="sm" align="center">
                <Icon name="check" />
                <Text variant="body-sm">{feature}</Text>
              </Flex>
            ))}
          </Stack>
        </Stack>
      </Card.Content>
    </Card.Root>
  );
}
