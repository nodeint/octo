import React, { useState } from 'react';
import { Button, PopoverProvider } from 'storybook/internal/components';
import { addons, types, useGlobals } from 'storybook/manager-api';

import { APPEARANCE_AXES, type AppearanceAxis, INITIAL_APPEARANCE } from './appearance';

type MenuProps = {
  readonly menu: AppearanceAxis['menu'];
  readonly title: string;
  readonly icon: React.JSX.Element;
};

function AppearanceIcon(): React.JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 1.5a5.5 5.5 0 0 1 0 11z" fill="currentColor" />
    </svg>
  );
}

function FontIcon(): React.JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 4V2.5h10V4M7 2.5v9M5 11.5h4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function LayoutIcon(): React.JSX.Element {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2 2h10v10H2zM2 5.5h10M6 5.5V12" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function AppearanceMenu({ menu, title, icon }: MenuProps): React.JSX.Element {
  const axes = APPEARANCE_AXES.filter((axis) => axis.menu === menu);
  const [globals, updateGlobals] = useGlobals();
  const [openAxis, setOpenAxis] = useState<AppearanceAxis | null>(null);

  /** Globals arrive after the preview loads; until then show the initial value. */
  const currentValue = (axis: AppearanceAxis): string => String(globals[axis.key] ?? INITIAL_APPEARANCE[axis.key]);

  const rows = openAxis === null
    ? axes.map((axis) => ({
        id: axis.key,
        title: axis.label,
        right: currentValue(axis),
        active: false,
        onClick: (): void => setOpenAxis(axis),
      }))
    : [
        { id: 'back', title: `‹ ${openAxis.label}`, right: '', active: false, onClick: (): void => setOpenAxis(null) },
        ...openAxis.options.map((option) => ({
          id: option,
          title: option,
          right: '',
          active: currentValue(openAxis) === option,
          onClick: (): void => updateGlobals({ [openAxis.key]: option }),
        })),
      ];

  return (
    <PopoverProvider
      ariaLabel={title}
      placement="bottom-start"
      padding={4}
      onVisibleChange={(isVisible: boolean) => {
        if (!isVisible) setOpenAxis(null);
      }}
      popover={(
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 160 }}>
          {rows.map((row) => (
            <Button
              key={row.id}
              ariaLabel={false}
              variant={row.active ? 'solid' : 'ghost'}
              onClick={row.onClick}
              style={{ justifyContent: 'space-between', gap: 16 }}
            >
              <span>{row.title}</span>
              <span>{row.right}</span>
            </Button>
          ))}
        </div>
      )}
    >
      <Button variant="ghost" padding="small" ariaLabel={title}>
        {icon}
      </Button>
    </PopoverProvider>
  );
}

const TOOLS: readonly MenuProps[] = [
  { menu: 'appearance', title: 'Appearance', icon: <AppearanceIcon /> },
  { menu: 'font', title: 'Font', icon: <FontIcon /> },
  { menu: 'layout', title: 'Layout', icon: <LayoutIcon /> },
];

for (const tool of TOOLS) {
  const toolId = `octo/${tool.menu}`;

  addons.register(toolId, () => {
    addons.add(toolId, {
      type: types.TOOL,
      title: tool.title,
      render: () => <AppearanceMenu {...tool} />,
    });
  });
}
