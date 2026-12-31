import { Toggle } from '@workspace/ds/toggle';
import { ToggleGroup } from '@workspace/ds/toggle-group';

type ChoiceGroupProps<Value extends string> = Readonly<{
  'aria-label': string
  options: readonly Readonly<{ value: Value, label: string }>[]
  /** `null` presses nothing. */
  value: Value | null
  onValueChange: (value: Value) => void
}>;

/** Toggles of which one stays pressed: pressing it again changes nothing. */
export function ChoiceGroup<Value extends string>({
  options,
  value,
  onValueChange,
  ...props
}: ChoiceGroupProps<Value>): React.JSX.Element {
  return (
    <ToggleGroup<Value>
      layout="grouped"
      variant="inset"
      divided
      wrap
      value={value === null ? [] : [value]}
      onValueChange={(values) => {
        const next = values.at(0);
        if (next !== undefined) {
          onValueChange(next);
        }
      }}
      {...props}
    >
      {options.map((option) => (
        <Toggle key={option.value} value={option.value} variant='subtle' pressedVariant='destructive'>{option.label}</Toggle>
      ))}
    </ToggleGroup>
  );
}
