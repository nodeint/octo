import { Header } from '@workspace/ds/header';

export function BillingHeader(): React.JSX.Element {
  return (
    <Header.Root size="lg">
      <Header.Content>
        <Header.Title>Subscriptions</Header.Title>
        <Header.Description>What each organization pays for.</Header.Description>
      </Header.Content>
    </Header.Root>
  );
}
