import { Icon } from '@workspace/ds/icon';
import { Sidebar } from '@workspace/ds/sidebar';
import { Toolbar } from '@workspace/ds/toolbar';

/**
 * Opens and closes the appearance customizer of the `Sidebar.Provider` above it. It renders inside a `Toolbar.Root`.
 */
export function AppearanceButton(): React.ReactElement {
  const customizer = Sidebar.useSidebar();

  return (
    <Toolbar.Button
      variant="outline"
      shape="icon"
      aria-label="Customize appearance"
      aria-expanded={customizer.isOpen}
      onClick={customizer.toggle}
    >
      <Icon name="palette" />
    </Toolbar.Button>
  );
}
