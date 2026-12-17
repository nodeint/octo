import { Text } from '@workspace/ds/text';

/** A table header cell that shows a plain label. */
export function labelHeader(label: string): () => React.JSX.Element {
  return () => <Text variant="label">{label}</Text>;
}
