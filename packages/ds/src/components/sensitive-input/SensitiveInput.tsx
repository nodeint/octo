'use client';

import { useControlled } from '@base-ui/utils/useControlled';
import { useIsoLayoutEffect } from '@base-ui/utils/useIsoLayoutEffect';
import { useMergedRefs } from '@base-ui/utils/useMergedRefs';
import { visuallyHidden } from '@base-ui/utils/visuallyHidden';
import * as React from 'react';

import { withDefaultVariant } from '../../lib/control';
import type { OmitFromUnion } from '../../lib/paint';
import { Button } from '../button';
import { Input as InputBase } from '../input';
import { InputGroup } from '../input-group';
import { useCopyValue } from './useCopyValue';

/** Asks 1Password, LastPass and Bitwarden to leave a field alone. */
const PASSWORD_MANAGER_OPT_OUT = {
  'data-1p-ignore': true,
  'data-lpignore': true,
  'data-bwignore': true,
} as const;

type SensitiveInputContextValue = {
  readonly isRevealed: boolean;
  readonly toggleRevealed: () => void;
  readonly inputRef: React.RefObject<HTMLInputElement | null>;
  /** Whether the input is disabled, by its own prop or by a `Field`. */
  readonly isDisabled: boolean;
  readonly setDisabled: (isDisabled: boolean) => void;
};

const SensitiveInputContext = React.createContext<SensitiveInputContextValue | null>(null);

function useSensitiveInput(): SensitiveInputContextValue {
  const context = React.useContext(SensitiveInputContext);
  if (!context) throw new Error('[SensitiveInput] Parts must be inside SensitiveInput.Root.');
  return context;
}

/**
 * The box of a password or API key field: an `InputGroup.Root` that holds whether the value is shown. Put a
 * `SensitiveInput.Input` in it, and the buttons beside it.
 */
function Root({
  variant = 'field',
  revealed: revealedProp,
  defaultRevealed = false,
  onRevealedChange,
  ...props
}: Root.Props): React.JSX.Element {
  const [isRevealed, setRevealed] = useControlled({
    controlled: revealedProp,
    default: defaultRevealed,
    name: 'SensitiveInput',
    state: 'revealed',
  });
  const [isDisabled, setDisabled] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const toggleRevealed = (): void => {
    setRevealed(!isRevealed);
    onRevealedChange?.(!isRevealed);
  };

  return (
    <SensitiveInputContext.Provider value={{ isRevealed, toggleRevealed, inputRef, isDisabled, setDisabled }}>
      <InputGroup.Root variant={variant} data-sensitive-input="root" {...props} />
    </SensitiveInputContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `SensitiveInput.Root.Props`
namespace Root {
  export type Props = InputGroup.Root.Props & {
    /** Controls whether the value is shown as plain text. */
    revealed?: boolean;
    /** Whether an uncontrolled field starts revealed. Defaults to `false`. */
    defaultRevealed?: boolean;
    onRevealedChange?: (isRevealed: boolean) => void;
  };
}

/** The native input; it hands its disabled state, which a `Field` may set, to the buttons. */
function Control({ isDisabled, ...props }: React.ComponentProps<'input'> & { isDisabled: boolean }): React.JSX.Element {
  const { setDisabled } = useSensitiveInput();
  useIsoLayoutEffect(() => setDisabled(isDisabled), [isDisabled, setDisabled]);
  return <input {...props} />;
}

/**
 * The input, masked until revealed. Without `autoComplete` it asks the browser and password managers to leave it
 * alone, which suits an API key; for a login pass `current-password` or `new-password`.
 */
function Input({ autoComplete, ref, ...props }: Input.Props): React.JSX.Element {
  const { isRevealed, inputRef } = useSensitiveInput();
  const mergedRef = useMergedRefs(inputRef, ref);

  return (
    <InputBase
      {...(autoComplete === undefined ? PASSWORD_MANAGER_OPT_OUT : {})}
      autoComplete={autoComplete ?? 'off'}
      autoCapitalize="off"
      autoCorrect="off"
      spellCheck={false}
      {...props}
      ref={mergedRef}
      type={isRevealed ? 'text' : 'password'}
      data-sensitive-input="input"
      render={(controlProps, { disabled }) => <Control {...controlProps} isDisabled={disabled} />}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `SensitiveInput.Input.Props`
namespace Input {
  export type Props = Omit<InputBase.Props, 'type' | 'size' | 'width' | 'render'>;
}

type ButtonProps<State> = OmitFromUnion<Button.Props, 'children'> & {
  /** The icon of the button, or a function of its state that returns one. */
  children?: React.ReactNode | ((state: State) => React.ReactNode);
};

/** The button that shows and hides the value. It needs an `aria-label` that stays the same in both states. */
function Toggle({ children, disabled, onClick, onMouseDown, ...props }: Toggle.Props): React.JSX.Element {
  const { isRevealed, toggleRevealed, isDisabled } = useSensitiveInput();

  return (
    <Button
      size="xs"
      shape="icon"
      aria-pressed={isRevealed}
      data-sensitive-input="toggle"
      {...withDefaultVariant(props, 'ghost')}
      disabled={isDisabled || disabled}
      onMouseDown={(event) => {
        // Keeps focus and the caret in the input.
        event.preventDefault();
        onMouseDown?.(event);
      }}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) toggleRevealed();
      }}
    >
      {typeof children === 'function' ? children({ isRevealed }) : children}
    </Button>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `SensitiveInput.Toggle.Props`
namespace Toggle {
  export type State = { readonly isRevealed: boolean };
  export type Props = ButtonProps<State>;
}

/** The button that writes the value to the clipboard, masked or not. It needs an `aria-label`. */
function Copy({
  children,
  disabled,
  onClick,
  onMouseDown,
  onValueCopied,
  onCopyError,
  copiedMessage = 'Copied',
  ...props
}: Copy.Props): React.JSX.Element {
  const { inputRef, isDisabled } = useSensitiveInput();
  const { isCopied, copyValue } = useCopyValue({ onValueCopied, onCopyError });

  return (
    <>
      <span role="status" style={visuallyHidden}>{isCopied ? copiedMessage : ''}</span>
      <Button
        size="xs"
        shape="icon"
        data-sensitive-input="copy"
        {...withDefaultVariant(props, 'ghost')}
        disabled={isDisabled || disabled}
        onMouseDown={(event) => {
          event.preventDefault();
          onMouseDown?.(event);
        }}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) void copyValue(inputRef.current?.value);
        }}
      >
        {typeof children === 'function' ? children({ isCopied }) : children}
      </Button>
    </>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `SensitiveInput.Copy.Props`
namespace Copy {
  export type State = { readonly isCopied: boolean };
  export type Props = ButtonProps<State> & {
    onValueCopied?: () => void;
    /** Receives a failed clipboard write. Without it the rejection is left unhandled. */
    onCopyError?: (error: unknown) => void;
    /** Announced to screen readers after a copy. Defaults to `Copied`. */
    copiedMessage?: string;
  };
}

export { Copy, Input, Root, Toggle };
