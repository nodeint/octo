import { Badge } from '@workspace/ds/badge';
import { Card } from '@workspace/ds/card';
import { DropdownMenu } from '@workspace/ds/dropdown-menu';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { List } from '@workspace/ds/list';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { type Plan, PLAN_STATUS_LABELS } from '../model/plan';
import { formatMoney } from '../model/plan-money';

type PlanCardProps = Readonly<{
  plan: Plan
  isBusy: boolean
  onEdit: (plan: Plan) => void
  onSetArchived: (plan: Plan, isArchived: boolean) => void
}>;

function PlanActionsMenu({ plan, isBusy, onEdit, onSetArchived }: PlanCardProps): React.JSX.Element {
  const isArchived = plan.status === 'archived';
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger aria-label={`Actions for ${plan.name}`} variant="ghost" size="sm" shape="icon" disabled={isBusy}>
        <Icon name="more-horizontal" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner align="end">
          <DropdownMenu.Popup>
            <DropdownMenu.Content>
              <DropdownMenu.Item onClick={() => onEdit(plan)}>
                <List.ItemContent><List.ItemTitle>Edit plan</List.ItemTitle></List.ItemContent>
              </DropdownMenu.Item>
              <DropdownMenu.Item onClick={() => onSetArchived(plan, !isArchived)}>
                <List.ItemContent>
                  <List.ItemTitle>{isArchived ? 'Unarchive plan' : 'Archive plan'}</List.ItemTitle>
                </List.ItemContent>
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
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
  const { plan } = props;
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
