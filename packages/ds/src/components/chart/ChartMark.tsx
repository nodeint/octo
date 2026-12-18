import type * as React from 'react';

type MarkStyle = React.CSSProperties & { '--chart-mark-color'?: string };

/** The mark of a series: a colored dot, line or dashed line, or the icon of its config entry. */
function ChartMark({ color, shape = 'dot', icon: Icon }: ChartMark.Props): React.JSX.Element {
  if (Icon !== undefined) {
    return (
      <span data-chart="icon" aria-hidden="true">
        <Icon />
      </span>
    );
  }
  const style: MarkStyle = { '--chart-mark-color': color };
  return <span data-chart="mark" data-chart-mark-shape={shape} aria-hidden="true" style={style} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ChartMark.Props`
namespace ChartMark {
  export type Props = {
    color?: string
    shape?: 'dot' | 'line' | 'dashed'
    icon?: React.ComponentType
  };
}

export { ChartMark };
