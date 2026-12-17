import { Button } from '@workspace/ds/button';
import { Header } from '@workspace/ds/header';
import { Icon } from '@workspace/ds/icon';

type OrganizationsHeaderProps = Readonly<{
  /** The button that adds an organization shows when this is given. */
  onAdd?: () => void
  isBusy?: boolean
}>;

export function OrganizationsHeader({ onAdd, isBusy = false }: OrganizationsHeaderProps): React.JSX.Element {
  return (
    <Header.Root size="lg">
      <Header.Content>
        <Header.Title>Organizations</Header.Title>
        <Header.Description>The tenants of the platform, and the plan each one is on.</Header.Description>
      </Header.Content>
      {onAdd === undefined
        ? null
        : (
            <Header.Action position="sticky" top="0">
              <Button disabled={isBusy} onClick={onAdd}><Icon name="plus" /> New organization</Button>
            </Header.Action>
          )}
    </Header.Root>
  );
}
