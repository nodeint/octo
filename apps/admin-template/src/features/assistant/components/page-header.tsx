import { Header } from '@workspace/ds/header';

type PageHeaderProps = Readonly<{ title: string, description: string }>;

/** The title and description of an assistant page that is a list, such as the activity and the schedules. */
export function PageHeader({ title, description }: PageHeaderProps): React.JSX.Element {
  return (
    <Header.Root size="lg">
      <Header.Content>
        <Header.Title>{title}</Header.Title>
        <Header.Description>{description}</Header.Description>
      </Header.Content>
    </Header.Root>
  );
}
