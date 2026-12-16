import { Item } from '@workspace/ds/item';
import { Stack } from '@workspace/ds/stack';
import { Text } from '@workspace/ds/text';
import { Children, Fragment } from 'react';

type SettingsSectionProps = Readonly<{
  title: string
  /** The `SettingsRow`s of the section. */
  children: React.ReactNode
}>;

/** One page of the settings dialog: a title over its rows. */
export function SettingsSection({ title, children }: SettingsSectionProps): React.JSX.Element {
  return (
    <Stack gap="md">
      <Text variant="label">{title}</Text>
      <Item.Group>
        {Children.toArray(children).map((row, index) => (
          <Fragment key={index}>
            {index > 0 && <Item.Separator />}
            {row}
          </Fragment>
        ))}
      </Item.Group>
    </Stack>
  );
}
