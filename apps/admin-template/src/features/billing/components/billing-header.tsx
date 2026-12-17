import { Header } from '@workspace/ds/header';

export function BillingHeader(): React.JSX.Element {
  return (
    <Header.Root size="lg">
      <Header.Content>
        <Header.Title>Subscriptions</Header.Title>
        <Header.Description>What each organization pays for, and what it has been billed.</Header.Description>
      </Header.Content>
    </Header.Root>
  );
}
