import { Item } from '@workspace/ds/item';

type SettingsRowProps = Readonly<{
  label: string
  value: React.ReactNode
  media?: React.ReactNode
  action?: React.ReactNode
}>;

/** One setting: what it is, its current value, and the control that changes it. */
export function SettingsRow({ label, value, media, action }: SettingsRowProps): React.JSX.Element {
  return (
    <Item.Root>
      {media}
      <Item.Content>
        <Item.Title>{label}</Item.Title>
        <Item.Description>{value}</Item.Description>
      </Item.Content>
      {action === undefined ? null : <Item.Actions>{action}</Item.Actions>}
    </Item.Root>
  );
}
