'use client';

import * as React from 'react';

import { DropdownMenu } from '../dropdown-menu';
import { Icon } from '../icon';
import { List } from '../list';

type LightModeMenuMode = 'light' | 'dark' | 'system'
type LightModeMenuSize = 'xs' | 'sm' | 'md' | 'lg'

const OPTIONS = [
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
  { value: 'system', label: 'System', icon: 'laptop' },
] as const satisfies readonly { value: LightModeMenuMode, label: string, icon: string }[];

type LightModeMenuProps = {
  size?: LightModeMenuSize
  disabled?: boolean
  className?: string
  value?: LightModeMenuMode
  /** The initial mode when uncontrolled. Default `system`. */
  defaultValue?: LightModeMenuMode
  onValueChange?: (value: LightModeMenuMode) => void
}

function isLightMode(value: unknown): value is LightModeMenuMode {
  return OPTIONS.some((option) => option.value === value);
}

/**
 * A menu that offers light, dark and system. It holds no state beyond the picked value and does not store it or
 * change the page: apply `onValueChange` to the theme yourself.
 */
function LightModeMenu({
  size,
  disabled,
  className,
  value,
  defaultValue = 'system',
  onValueChange,
}: LightModeMenu.Props): React.JSX.Element {
  const [innerValue, setInnerValue] = React.useState<LightModeMenuMode>(defaultValue);
  const mode = value ?? innerValue;
  const current = OPTIONS.find((option) => option.value === mode) ?? OPTIONS[2];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        shape="icon"
        variant="ghost"
        size={size}
        disabled={disabled}
        className={className}
        aria-label={`Color mode: ${current.label}`}
      >
        <Icon name={current.icon} />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Positioner align="end">
          <DropdownMenu.Popup>
            <DropdownMenu.Content>
              <DropdownMenu.RadioGroup
                value={mode}
                onValueChange={(next) => {
                  if (isLightMode(next)) {
                    setInnerValue(next);
                    onValueChange?.(next);
                  }
                }}
              >
                {OPTIONS.map((option) => (
                  <DropdownMenu.RadioItem key={option.value} value={option.value}>
                    <List.ItemAddon>
                      <Icon name={option.icon} />
                    </List.ItemAddon>
                    <List.ItemContent>
                      <List.ItemTitle>{option.label}</List.ItemTitle>
                    </List.ItemContent>
                    <List.ItemAddon align="end">
                      <DropdownMenu.RadioItemIndicator>
                        <Icon name="check" />
                      </DropdownMenu.RadioItemIndicator>
                    </List.ItemAddon>
                  </DropdownMenu.RadioItem>
                ))}
              </DropdownMenu.RadioGroup>
            </DropdownMenu.Content>
          </DropdownMenu.Popup>
        </DropdownMenu.Positioner>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `LightModeMenu.Props`
namespace LightModeMenu {
  export type Props = LightModeMenuProps;
  export type Mode = LightModeMenuMode;
  export type Size = LightModeMenuSize;
}

export { LightModeMenu };
