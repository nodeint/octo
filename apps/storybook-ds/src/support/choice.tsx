import { Checkbox } from '@workspace/ds/checkbox';
import { Icon } from '@workspace/ds/icon';
import { RadioGroup } from '@workspace/ds/radio-group';
import { Switch } from '@workspace/ds/switch';

/** A checkbox assembled the usual way: the check glyph first, the dash second. */
export function CheckboxControl(props: Checkbox.Root.Props): React.JSX.Element {
  return (
    <Checkbox.Root {...props}>
      <Checkbox.Indicator>
        <Icon name="check" size="xs" />
        <Icon name="minus" size="xs" />
      </Checkbox.Indicator>
    </Checkbox.Root>
  );
}

/** A switch assembled the usual way: a track with its thumb. */
export function SwitchControl(props: Switch.Root.Props): React.JSX.Element {
  return (
    <Switch.Root {...props}>
      <Switch.Thumb />
    </Switch.Root>
  );
}

/** A radio assembled the usual way: an item with its dot. */
export function RadioControl(props: RadioGroup.Item.Props): React.JSX.Element {
  return (
    <RadioGroup.Item {...props}>
      <RadioGroup.Indicator />
    </RadioGroup.Item>
  );
}
