import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';

import { cn } from '../../lib/utils';

/** `thin` is `--surface-border-width`, `thick` is twice that. */
type SeparatorThickness = 'thin' | 'thick';

type SeparatorLineStyle = 'solid' | 'dashed' | 'dotted';

type SeparatorProps = SeparatorPrimitive.Props & {
  /** How thick the line is. Default `thin`. */
  thickness?: SeparatorThickness;
  /** How the line is drawn. Default `solid`. */
  lineStyle?: SeparatorLineStyle;
};

function Separator({
  className,
  orientation = 'horizontal',
  thickness = 'thin',
  lineStyle = 'solid',
  ...props
}: SeparatorProps): React.JSX.Element {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      data-separator="root"
      data-thickness={thickness}
      data-line-style={lineStyle}
      orientation={orientation}
      className={cn('separator', className)}
      {...props}
    />
  );
}

export { Separator };
export type { SeparatorLineStyle, SeparatorProps, SeparatorThickness };
