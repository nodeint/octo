import { Affix } from '@workspace/ds/affix';
import { Button } from '@workspace/ds/button';
import { Header } from '@workspace/ds/header';
import { Icon } from '@workspace/ds/icon';
import { useMediaQuery } from '@workspace/ds/media-query';

/** The width from which the action pins; below it the action stays in the header. */
const MD_QUERY = '(min-width: 48rem)';

type OrganizationsHeaderProps = Readonly<{
  /** The button that adds an organization shows when this is given. */
  onAdd?: () => void
  isBusy?: boolean
}>;

export function OrganizationsHeader({ onAdd, isBusy = false }: OrganizationsHeaderProps): React.JSX.Element {
  const isMd = useMediaQuery(MD_QUERY);

  return (
    <Header.Root size="lg">
      <Header.Content>
        <Header.Title>Organizations</Header.Title>
        <Header.Description>The tenants of the platform, and the plan each one is on.</Header.Description>
      </Header.Content>
      {onAdd === undefined
        ? null
        : (
            <Header.Action>
              <Affix disabled={!isMd}>
                <Button disabled={isBusy} onClick={onAdd}><Icon name="plus" /> New organization</Button>
              </Affix>
            </Header.Action>
          )}
    </Header.Root>
  );
}
