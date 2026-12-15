import { Box } from '@workspace/ds/box';
import { FloatingToolbar } from '@workspace/ds/floating-toolbar';
import { Icon } from '@workspace/ds/icon';
import { Text } from '@workspace/ds/text';
import { Toolbar } from '@workspace/ds/toolbar';

type UsersSelectionBarProps = Readonly<{
  selectedCount: number
  onSelectAll: () => void
  onDisable: () => void
  onDelete: () => void
  onClear: () => void
}>;

/** Floats over the list while users are selected, with what can be done to them at once. */
export function UsersSelectionBar(
  { selectedCount, onSelectAll, onDisable, onDelete, onClear }: UsersSelectionBarProps,
): React.JSX.Element {
  return (
    <FloatingToolbar.Root
      open={selectedCount > 0}
      aria-label="Selected users"
      size="lg"
      tone='base'
      emphasis='contrast'
    >
      <Box px="md"><Text variant="label" overflow="no-wrap">{`${selectedCount} selected`}</Text></Box>
      <Toolbar.Button onClick={onSelectAll}>Select all</Toolbar.Button>
      <Toolbar.Separator bleed />
      <FloatingToolbar.Overflow>
        <FloatingToolbar.Action onClick={onDisable}>Disable</FloatingToolbar.Action>
        <FloatingToolbar.Action variant="destructive" icon={<Icon name="trash-2" />} onClick={onDelete}>
          Delete
        </FloatingToolbar.Action>
      </FloatingToolbar.Overflow>
      <Toolbar.Separator bleed/>
      <Toolbar.Button shape="icon" aria-label="Clear selection" onClick={onClear}><Icon name="x" /></Toolbar.Button>
    </FloatingToolbar.Root>
  );
}
