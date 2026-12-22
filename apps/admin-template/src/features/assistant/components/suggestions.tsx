import { Button } from '@workspace/ds/button';
import { Flex } from '@workspace/ds/flex';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';

import { groupScriptsByTopic, type Script } from '../model/scripts';

type SuggestionsProps = Readonly<{
  scripts: readonly Script[]
  onPick: (script: Script) => void
}>;

/** More suggestions than this are split by topic, so a long list reads as a few short ones. */
const GROUPING_THRESHOLD = 4;

type ChipsProps = SuggestionsProps;

function Chips({ scripts, onPick }: ChipsProps): React.JSX.Element {
  return (
    <Flex gap="xs" wrap="wrap">
      {scripts.map((script) => (
        <Button key={script.id} variant="secondary" size="sm" onClick={() => onPick(script)}>
          {script.label}
        </Button>
      ))}
    </Flex>
  );
}

/** Questions the assistant can answer. Pressing one sends it as the admin's message. */
export function Suggestions({ scripts, onPick }: SuggestionsProps): React.JSX.Element {
  if (scripts.length <= GROUPING_THRESHOLD) {
    return (
      <Stack gap="xs" render={<section aria-label="Suggestions" />}>
        <Text variant="caption" emphasis="muted">Try asking</Text>
        <Chips scripts={scripts} onPick={onPick} />
      </Stack>
    );
  }
  return (
    <Stack gap="md" render={<section aria-label="Suggestions" />}>
      {groupScriptsByTopic(scripts).map((group) => (
        <Stack key={group.topic} gap="xs">
          <Text variant="caption" emphasis="muted">{group.label}</Text>
          <Chips scripts={group.scripts} onPick={onPick} />
        </Stack>
      ))}
    </Stack>
  );
}
