import type { FunctionCallItem, ItemEvent, ItemStatus, MessageItem, OutputItem } from './responses';

function replaceAt(items: readonly OutputItem[], index: number, item: OutputItem): readonly OutputItem[] {
  return items.map((existing, position) => (position === index ? item : existing));
}

function requireMessage(items: readonly OutputItem[], index: number, event: ItemEvent): MessageItem {
  const item = items.at(index);
  if (item?.type !== 'message') {
    throw new Error(`Event ${event.type} names output ${index}, which is not a message.`);
  }
  return item;
}

function requireFunctionCall(items: readonly OutputItem[], index: number, event: ItemEvent): FunctionCallItem {
  const item = items.at(index);
  if (item?.type !== 'function_call') {
    throw new Error(`Event ${event.type} names output ${index}, which is not a function call.`);
  }
  return item;
}

function withText(message: MessageItem, contentIndex: number, change: (text: string) => string): MessageItem {
  return {
    ...message,
    content: message.content.map((part, position) => (
      position === contentIndex ? { ...part, text: change(part.text) } : part
    )),
  };
}

/**
 * The output after one more event. The server saves with it as it sends, and the browser draws with it as it
 * receives, so both hold the same items.
 */
export function foldItemEvent(items: readonly OutputItem[], event: ItemEvent): readonly OutputItem[] {
  switch (event.type) {
    case 'response.output_item.added':
      return [...items.slice(0, event.output_index), event.item, ...items.slice(event.output_index + 1)];
    case 'response.output_item.done':
      return replaceAt(items, event.output_index, event.item);
    case 'response.content_part.added': {
      const message = requireMessage(items, event.output_index, event);
      return replaceAt(items, event.output_index, { ...message, content: [...message.content, event.part] });
    }
    case 'response.output_text.delta': {
      const message = requireMessage(items, event.output_index, event);
      return replaceAt(items, event.output_index, withText(message, event.content_index, (text) => text + event.delta));
    }
    case 'response.output_text.done': {
      const message = requireMessage(items, event.output_index, event);
      return replaceAt(items, event.output_index, withText(message, event.content_index, () => event.text));
    }
    case 'response.function_call_arguments.delta': {
      const call = requireFunctionCall(items, event.output_index, event);
      return replaceAt(items, event.output_index, { ...call, arguments: call.arguments + event.delta });
    }
    case 'response.function_call_arguments.done': {
      const call = requireFunctionCall(items, event.output_index, event);
      return replaceAt(items, event.output_index, { ...call, arguments: event.arguments });
    }
    case 'response.content_part.done':
      return items;
    default: {
      const unreachable: never = event;
      throw new Error(`Unknown event ${JSON.stringify(unreachable)}.`);
    }
  }
}

/** An answer that ends early leaves its running items `incomplete`, so none looks like it is still working. */
export function closeItems(items: readonly OutputItem[]): readonly OutputItem[] {
  const close = (status: ItemStatus): ItemStatus => (status === 'in_progress' ? 'incomplete' : status);
  return items.map((item) => ({ ...item, status: close(item.status) }));
}
