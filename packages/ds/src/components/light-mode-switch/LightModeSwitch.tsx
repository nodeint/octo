'use client';

import * as React from 'react';

import { DropdownMenu } from '../dropdown-menu';
import { Icon } from '../icon';
import { List } from '../list';
import { Toggle } from '../toggle';

type LightMode = 'light' | 'dark' | 'system'
type LightModeSwitchSize = 'xs' | 'sm' | 'md' | 'lg'

const OPTIONS = [
  { value: 'light', label: 'Light', icon: 'sun' },
  { value: 'dark', label: 'Dark', icon: 'moon' },
  { value: 'system', label: 'System', icon: 'laptop' },
] as const satisfies readonly { value: LightMode, label: string, icon: string }[];

type LightModeSwitchBaseProps = {
  size?: LightModeSwitchSize
  disabled?: boolean
  className?: string
}

type LightModeSwitchSelectProps = LightModeSwitchBaseProps & {
  /** `select` is a menu that offers light, dark and system. */
  variant: 'select'
  value?: LightMode
  defaultValue?: LightMode
  onValueChange?: (value: LightMode) => void
}

type LightModeSwitchToggleProps = LightModeSwitchBaseProps & {
  /** `toggle` flips between light and dark. Default. */
  variant?: 'toggle'
  value?: Exclude<LightMode, 'system'>
  defaultValue?: Exclude<LightMode, 'system'>
  onValueChange?: (value: Exclude<LightMode, 'system'>) => void
}

type LightModeSwitchProps = LightModeSwitchSelectProps | LightModeSwitchToggleProps

function isLightMode(value: unknown): value is LightMode {
  return OPTIONS.some((option) => option.value === value);
}

function ToggleSwitch({
  size,
  disabled,
  className,
  value,
  defaultValue = 'light',
  onValueChange,
}: LightModeSwitchToggleProps): React.JSX.Element {
  return (
    <Toggle
      data-light-mode-switch="root"
      shape="icon"
      size={size}
      disabled={disabled}
      className={className}
      aria-label="Dark mode"
      pressed={value === undefined ? undefined : value === 'dark'}
      defaultPressed={defaultValue === 'dark'}
      onPressedChange={(pressed) => onValueChange?.(pressed ? 'dark' : 'light')}
    >
      {/* Both glyphs render so a pressed state, controlled or not, picks one with CSS only. */}
      <Icon name="sun" data-light-mode-switch="light" />
      <Icon name="moon" data-light-mode-switch="dark" />
    </Toggle>
  );
}

function SelectSwitch({
  size,
  disabled,
  className,
  value,
  defaultValue = 'system',
  onValueChange,
}: LightModeSwitchSelectProps): React.JSX.Element {
  const [innerValue, setInnerValue] = React.useState<LightMode>(defaultValue);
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

/**
 * The control that picks the light mode. It holds no state beyond the picked value and does not store it or
 * change the page: apply `onValueChange` to the theme yourself.
 */
function LightModeSwitch(props: LightModeSwitch.Props): React.JSX.Element {
  return props.variant === 'select' ? <SelectSwitch {...props} /> : <ToggleSwitch {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `LightModeSwitch.Props`
namespace LightModeSwitch {
  export type Props = LightModeSwitchProps;
  export type Mode = LightMode;
  export type Size = LightModeSwitchSize;
}

export { LightModeSwitch };
