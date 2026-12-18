import { LoadFailed as LoadFailedBanner } from '../../../components/load-failed';

export function LoadFailed({ onRetry }: { onRetry: () => void }): React.JSX.Element {
  return (
    <LoadFailedBanner
      title="Could not load the dashboard"
      description="The dashboard service did not respond. Try again in a moment."
      onRetry={onRetry}
    />
  );
}
