import { Button } from '@workspace/ds/button';
import { Flex } from '@workspace/ds/flex';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import type { Script } from '../model/scripts';

type SuggestionsProps = Readonly<{
  scripts: readonly Script[]
  onPick: (script: Script) => void
}>;

/** Questions the assistant can answer. Pressing one sends it as the admin's message. */
export function Suggestions({ scripts, onPick }: SuggestionsProps): React.JSX.Element {
  return (
    <Stack gap="xs" render={<section aria-label="Suggestions" />}>
      <Text variant="caption" emphasis="muted">Try asking</Text>
      <Flex gap="xs" wrap="wrap">
        {scripts.map((script) => (
          <Button key={script.id} variant="outline" size="sm" onClick={() => onPick(script)}>
            {script.label}
          </Button>
        ))}
      </Flex>
    </Stack>
  );
}
