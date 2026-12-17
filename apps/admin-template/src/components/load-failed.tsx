import { Banner } from '@workspace/ds/banner';
import { Button } from '@workspace/ds/button';
import { Icon } from '@workspace/ds/icon';

type LoadFailedProps = Readonly<{
  title: string
  description: string
  onRetry: () => void
}>;

/** The banner a page shows when its first load failed. */
export function LoadFailed({ title, description, onRetry }: LoadFailedProps): React.JSX.Element {
  return (
    <Banner.Root variant="destructive">
      <Banner.Icon><Icon name="triangle-alert" /></Banner.Icon>
      <Banner.Content>
        <Banner.Title>{title}</Banner.Title>
        <Banner.Description>{description}</Banner.Description>
      </Banner.Content>
      <Banner.Action>
        <Button variant="outline" onClick={onRetry}><Icon name="refresh-cw" /> Retry</Button>
      </Banner.Action>
    </Banner.Root>
  );
}
