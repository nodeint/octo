import { Flex } from '@workspace/ds';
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
      <Flex width="sm" height='control-md' align='center'>
        <Text variant="label">{label}</Text>
      </Flex>
      <Stack gap="xs" flex={isMobile ? undefined : '1'} minWidth='0'>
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
    <Stack orientation="horizontal" align="center" gap="sm" minHeight='control-md'>
      <Stack orientation="horizontal" align="center" wrap gap="sm" flex="1">
        {children}
      </Stack>
      {action}
    </Stack>
  );
}
