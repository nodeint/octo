import { Button } from '@workspace/ds/button';
import { Header } from '@workspace/ds/header';
import { Icon } from '@workspace/ds/icon';

/** The page title, with the button that creates a plan when `onAdd` is given; `isBusy` disables it. */
export function PlansHeader({ onAdd, isBusy = false }: { onAdd?: () => void, isBusy?: boolean }): React.JSX.Element {
  return (
    <Header.Root size="lg">
      <Header.Content>
        <Header.Title>Plans</Header.Title>
        <Header.Description>The catalog of plans that organizations can subscribe to.</Header.Description>
      </Header.Content>
      {onAdd === undefined
        ? null
        : (
            <Header.Action>
              <Button disabled={isBusy} onClick={onAdd}><Icon name="plus" /> New plan</Button>
            </Header.Action>
          )}
    </Header.Root>
  );
}
