import { Box } from '@workspace/ds/box';
import { Flex } from '@workspace/ds/flex';
import { Icon } from '@workspace/ds/icon';
import { Text } from '@workspace/ds/text';
import { Outlet } from 'react-router';

export default function AuthLayout(): React.ReactElement {
  return (
    <Box tone="base" emphasis="surface-secondary" render={<main />} p="lg" style={{ minHeight: '100dvh' }}>
      <Flex direction="column" align="center" justify="center" gap="xl" style={{ minHeight: 'inherit' }}>
        <Flex align="center" gap="sm">
          <Icon name="box" />
          <Text variant="title-sm">Acme Inc.</Text>
        </Flex>
        <Outlet />
      </Flex>
    </Box>
  );
}
