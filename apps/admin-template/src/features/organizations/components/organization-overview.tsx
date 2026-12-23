import { Card } from '@workspace/ds/card';
import { DescriptionList } from '@workspace/ds/description-list';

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
    <DescriptionList.Item>
      <DescriptionList.Label>{label}</DescriptionList.Label>
      <DescriptionList.Value>{children}</DescriptionList.Value>
    </DescriptionList.Item>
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
        <DescriptionList.Root orientation="vertical" columns={{ base: 1, md: 2, lg: 3 }}>
          <Figure label="Owner">{organization.ownerEmail}</Figure>
          <Figure label="Slug">{organization.slug}</Figure>
          <Figure label="Created">{formatDay(organization.createdAt)}</Figure>
          <Figure label="Members">{organization.members.length}</Figure>
          <Figure label="Plan">{plan.name}</Figure>
          <Figure label="Subscription"><SubscriptionStatusBadge status={subscription.status} /></Figure>
        </DescriptionList.Root>
      </Card.Content>
    </Card.Root>
  );
}
