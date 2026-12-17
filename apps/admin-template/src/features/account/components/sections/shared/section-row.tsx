import { Flex } from '@workspace/ds';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

type SectionRowProps = Readonly<{
  label: string
  isMobile: boolean
  children: React.ReactNode
}>;

/** One group of a section: its label beside its values, or above them on a phone. */
export function SectionRow({ label, isMobile, children }: SectionRowProps): React.JSX.Element {
  return (
    <Stack orientation={isMobile ? 'vertical' : 'horizontal'} align={isMobile ? undefined : 'start'} gap="md" py="lg">
      <Flex width="sm" height='control-md' align='center'>
        <Text variant="label">{label}</Text>
      </Flex>
      <Stack gap="sm" flex={isMobile ? undefined : '1'} minWidth='0'>
        {children}
      </Stack>
    </Stack>
  );
}

type SectionValueProps = Readonly<{
  children: React.ReactNode
  /** The control at the end of the line. */
  action?: React.ReactNode
}>;

/** One value of a row, with its control at the end. */
export function SectionValue({ children, action }: SectionValueProps): React.JSX.Element {
  return (
    <Stack orientation="horizontal" align="center" gap="sm" minHeight='control-md'>
      <Stack orientation="horizontal" align="center" wrap gap="sm" flex="1">
        {children}
      </Stack>
      {action}
    </Stack>
  );
}
