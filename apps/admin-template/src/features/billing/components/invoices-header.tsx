import { Header } from '@workspace/ds/header';

export function InvoicesHeader(): React.JSX.Element {
  return (
    <Header.Root size="lg">
      <Header.Content>
        <Header.Title>Invoices</Header.Title>
        <Header.Description>What each organization has been billed.</Header.Description>
      </Header.Content>
    </Header.Root>
  );
}
