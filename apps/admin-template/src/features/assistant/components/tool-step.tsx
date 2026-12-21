import { Collapsible } from '@workspace/ds/collapsible';
import { Icon } from '@workspace/ds/icon';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Trace } from '@workspace/ds/trace';

import type { ToolCallItem } from '../model/responses';
import { TOOL_LABELS } from '../model/tool-labels';
import { ToolResultView } from './tool-result-view';

const JSON_INDENT = 2;

function toTraceStatus(item: ToolCallItem): Trace.Status | undefined {
  if (item.status === 'in_progress') {
    return 'running';
  }
  return item.status === 'incomplete' ? 'error' : undefined;
}

function prettyArguments(text: string): string {
  try {
    return JSON.stringify(JSON.parse(text), null, JSON_INDENT);
  } catch {
    return text;
  }
}

function Code({ children }: { children: string }): React.JSX.Element {
  return <Text variant="code" overflow="pre" render={<pre />}>{children}</Text>;
}

/** One lookup as a line of the trace, with its arguments and raw result a click away. */
export function ToolStep({ item }: { item: ToolCallItem }): React.JSX.Element {
  const labels = TOOL_LABELS[item.name];
  const status = toTraceStatus(item);
  const title = item.status === 'completed' ? labels.done : labels.running;
  const line = (
    <Trace.Line status={status}>
      <Trace.Icon><Icon name="terminal" /></Trace.Icon>
      <Trace.Title>{item.status === 'incomplete' ? `${labels.running} (stopped)` : title}</Trace.Title>
    </Trace.Line>
  );
  if (item.result === null) {
    return line;
  }
  return (
    <Trace.Collapsible>
      <Trace.CollapsibleTrigger>
        {line}
        <Collapsible.Icon />
      </Trace.CollapsibleTrigger>
      <Trace.CollapsibleContent>
        <Collapsible.Guide>
          <Stack gap="sm">
            <Text variant="label-sm">{item.name}</Text>
            <Code>{prettyArguments(item.arguments)}</Code>
            <Code>{JSON.stringify(item.result, null, JSON_INDENT)}</Code>
          </Stack>
        </Collapsible.Guide>
      </Trace.CollapsibleContent>
    </Trace.Collapsible>
  );
}

/** What the lookup found, drawn for the admin below the step. */
export function ToolOutcome({ item }: { item: ToolCallItem }): React.JSX.Element | null {
  return item.result === null ? null : <ToolResultView result={item.result} />;
}
