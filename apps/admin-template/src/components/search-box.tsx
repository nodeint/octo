import { Icon } from '@workspace/ds/icon';
import { Input } from '@workspace/ds/input';
import { InputGroup } from '@workspace/ds/input-group';
import { Kbd } from '@workspace/ds/kbd';
import * as React from 'react';

const SEARCH_DEBOUNCE_MS = 250;
const SEARCH_SHORTCUT = '/';
const TYPING_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

function isTypingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || TYPING_TAGS.has(target.tagName));
}

type SearchBoxProps = {
  /** The search in the URL, which is the source of truth. */
  value: string
  onChange: (search: string) => void
  placeholder: string
  /** What the box searches, for assistive technology: "Search users". */
  label: string
};

/** The search box. It waits for a pause in typing before it changes the URL; `/` focuses it. */
export function SearchBox({ value, onChange, placeholder, label }: SearchBoxProps): React.JSX.Element {
  const [text, setText] = React.useState(value);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // The parent builds a new `onChange` on every render; reading it as an event keeps it out of the timer's deps.
  const commit = React.useEffectEvent((search: string) => onChange(search));

  React.useEffect(() => {
    if (text.trim() === value) {
      return undefined;
    }
    const timer = setTimeout(commit, SEARCH_DEBOUNCE_MS, text.trim());
    return () => clearTimeout(timer);
  }, [text, value]);

  // Cleared from elsewhere (the Clear button, a stat tile): the box follows.
  React.useEffect(() => {
    if (value === '') {
      setText('');
    }
  }, [value]);

  React.useEffect(() => {
    function focusOnShortcut(event: KeyboardEvent): void {
      if (event.key === SEARCH_SHORTCUT && !isTypingTarget(event.target)) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    document.addEventListener('keydown', focusOnShortcut);
    return () => document.removeEventListener('keydown', focusOnShortcut);
  }, []);

  return (
    <InputGroup.Root width="md">
      <InputGroup.Addon><Icon name="search" /></InputGroup.Addon>
      <Input
        ref={inputRef}
        value={text}
        onValueChange={setText}
        placeholder={placeholder}
        aria-label={label}
      />
      <InputGroup.Addon align="inline-end"><Kbd.Root>{SEARCH_SHORTCUT}</Kbd.Root></InputGroup.Addon>
    </InputGroup.Root>
  );
}
