import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

type PreferenceLineProps = Readonly<{
  label: string
  /** The control that changes the setting, at the end of the line. */
  children: React.ReactNode
}>;

/** One setting of a group: its label, and its control at the end of the line. */
export function PreferenceLine({ label, children }: PreferenceLineProps): React.JSX.Element {
  return (
    <Stack orientation="horizontal" align="center" gap="sm" minHeight="control-md">
      <Stack flex="1" minWidth="0">
        <Text variant="body">{label}</Text>
      </Stack>
      {children}
    </Stack>
  );
}
