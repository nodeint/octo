import { Empty } from '@workspace/ds/empty';
import { Icon } from '@workspace/ds/icon';
import { LinkButton } from '@workspace/ds/link-button';
import { Link } from 'react-router';

/** What the detail route shows for an id that names no organization (AC4). */
export function OrganizationNotFound(): React.JSX.Element {
  return (
    <Empty.Root bordered={false} width="full" py="2xl">
      <Empty.Media size="md"><Icon name="building" /></Empty.Media>
      <Empty.Header>
        <Empty.Title>Organization not found</Empty.Title>
        <Empty.Description>It may have been removed, or the link is wrong.</Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <LinkButton render={<Link to="/admin/organizations" />}>Back to organizations</LinkButton>
      </Empty.Content>
    </Empty.Root>
  );
}
