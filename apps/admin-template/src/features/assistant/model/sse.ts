import type { StreamEvent } from './responses';

/** One event as a server-sent event: its type is the `event` field and the whole event is the data. */
export function encodeEvent(event: StreamEvent): string {
  return `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`;
}

function isStreamEvent(value: unknown): value is StreamEvent {
  return typeof value === 'object' && value !== null && 'type' in value && typeof value.type === 'string'
    && 'sequence_number' in value && typeof value.sequence_number === 'number';
}

export type ParsedChunk = Readonly<{ events: readonly StreamEvent[], rest: string }>;

/**
 * Reads the complete events in `buffer`, which holds what the last call left in `rest` and the text that arrived
 * since. A trailing event that is not complete stays in `rest`.
 */
export function parseEvents(buffer: string): ParsedChunk {
  const blocks = buffer.replaceAll('\r\n', '\n').split('\n\n');
  const rest = blocks.pop() ?? '';
  const events: StreamEvent[] = [];
  for (const block of blocks) {
    const data = block.split('\n').filter((line) => line.startsWith('data:')).map((line) => line.slice('data:'.length).trimStart());
    if (data.length === 0) {
      continue;
    }
    const parsed: unknown = JSON.parse(data.join('\n'));
    if (!isStreamEvent(parsed)) {
      throw new Error('The stream sent an event the browser does not know.');
    }
    events.push(parsed);
  }
  return { events, rest };
}
