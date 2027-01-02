'use client';

import * as React from 'react';

import { Icon } from '../icon';
import { Toggle } from '../toggle';

type LightModeToggleMode = 'light' | 'dark'
type LightModeToggleSize = 'xs' | 'sm' | 'md' | 'lg'

type LightModeToggleProps = {
  size?: LightModeToggleSize
  disabled?: boolean
  className?: string
  value?: LightModeToggleMode
  /** The initial mode when uncontrolled. Default `light`. */
  defaultValue?: LightModeToggleMode
  onValueChange?: (value: LightModeToggleMode) => void
}

/**
 * A button that flips between light and dark. It holds no state beyond the picked value and does not store it or
 * change the page: apply `onValueChange` to the theme yourself.
 */
function LightModeToggle({
  size,
  disabled,
  className,
  value,
  defaultValue = 'light',
  onValueChange,
}: LightModeToggle.Props): React.JSX.Element {
  return (
    <Toggle
      data-light-mode-toggle="root"
      shape="icon"
      size={size}
      disabled={disabled}
      className={className}
      aria-label="Dark mode"
      pressed={value === undefined ? undefined : value === 'dark'}
      defaultPressed={defaultValue === 'dark'}
      onPressedChange={(pressed) => onValueChange?.(pressed ? 'dark' : 'light')}
      variant="outline"
    >
      {/* Both glyphs render so a pressed state, controlled or not, picks one with CSS only. */}
      <Icon name="sun" data-light-mode-toggle="light" />
      <Icon name="moon" data-light-mode-toggle="dark" />
    </Toggle>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `LightModeToggle.Props`
namespace LightModeToggle {
  export type Props = LightModeToggleProps;
  export type Mode = LightModeToggleMode;
  export type Size = LightModeToggleSize;
}

export { LightModeToggle };
