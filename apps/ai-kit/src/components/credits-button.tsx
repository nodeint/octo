import { Icon } from '@workspace/ds/icon';
import { Toolbar } from '@workspace/ds/toolbar';

/** The credit balance of the signed-in user. It renders inside a `Toolbar.Root`. */
export function CreditsButton(): React.ReactElement {
  return (
    <Toolbar.Button variant="outline">
      <Icon name="sparkles" />
      0 credits
    </Toolbar.Button>
  );
}
