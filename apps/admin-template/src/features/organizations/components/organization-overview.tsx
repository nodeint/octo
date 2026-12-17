import { Card } from '@workspace/ds/card';
import { Grid } from '@workspace/ds/grid';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { SubscriptionStatusBadge } from '../../billing/components/subscription-status-badge';
import type { Subscription } from '../../billing/model/subscription';
import type { Plan } from '../../plans/model/plan';
import { formatDay } from '../../users/model/user-time';
import type { Organization } from '../model/organization';

type OrganizationOverviewProps = Readonly<{
  organization: Organization
  subscription: Subscription
  plan: Plan
}>;

function Figure({ label, children }: { label: string, children: React.ReactNode }): React.JSX.Element {
  return (
    <Stack gap="xxs">
      <Text variant="caption" emphasis="subtle">{label}</Text>
      {children}
    </Stack>
  );
}

/** The details of an organization and its key figures (AC4). */
export function OrganizationOverview(props: OrganizationOverviewProps): React.JSX.Element {
  const { organization, subscription, plan } = props;
  return (
    <Card.Root>
      <Card.Header>
        <Card.HeaderContent>
          <Card.Title>Overview</Card.Title>
          <Card.Description>Who owns this organization and where it stands.</Card.Description>
        </Card.HeaderContent>
      </Card.Header>
      <Card.Content>
        <Grid columns={{ base: 1, md: 2, lg: 3 }} gap="lg">
          <Figure label="Owner"><Text>{organization.ownerEmail}</Text></Figure>
          <Figure label="Slug"><Text>{organization.slug}</Text></Figure>
          <Figure label="Created"><Text>{formatDay(organization.createdAt)}</Text></Figure>
          <Figure label="Members"><Text numeric>{organization.members.length}</Text></Figure>
          <Figure label="Plan"><Text>{plan.name}</Text></Figure>
          <Figure label="Subscription"><SubscriptionStatusBadge status={subscription.status} /></Figure>
        </Grid>
      </Card.Content>
    </Card.Root>
  );
}
