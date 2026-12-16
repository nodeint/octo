import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

type ProfileRowProps = Readonly<{
  label: string
  isMobile: boolean
  children: React.ReactNode
}>;

/** One group of the profile: its label beside its values, or above them on a phone. */
export function ProfileRow({ label, isMobile, children }: ProfileRowProps): React.JSX.Element {
  return (
    <Stack orientation={isMobile ? 'vertical' : 'horizontal'} align={isMobile ? undefined : 'start'} gap="md" py="lg">
      <Stack style={isMobile ? undefined : { width: '10rem', flexShrink: 0, paddingBlockStart: '0.5rem' }}>
        <Text variant="label">{label}</Text>
      </Stack>
      <Stack gap="xs" flex={isMobile ? undefined : '1'} style={{ minWidth: 0 }}>
        {children}
      </Stack>
    </Stack>
  );
}

type ProfileValueProps = Readonly<{
  children: React.ReactNode
  /** The control at the end of the line. */
  action?: React.ReactNode
}>;

/** One value of a row, with its control at the end. */
export function ProfileValue({ children, action }: ProfileValueProps): React.JSX.Element {
  return (
    <Stack orientation="horizontal" align="center" gap="sm" style={{ minHeight: '2.25rem' }}>
      <Stack orientation="horizontal" align="center" wrap gap="sm" flex="1" style={{ minWidth: 0 }}>
        {children}
      </Stack>
      {action}
    </Stack>
  );
}
