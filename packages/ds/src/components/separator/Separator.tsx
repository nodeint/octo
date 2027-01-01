import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';


/** `thin` is `--separator-border-width`, `thick` is twice that. */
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
}: Separator.Props): React.JSX.Element {
  return (
    <SeparatorPrimitive
      data-separator="root"
      data-thickness={thickness}
      data-line-style={lineStyle}
      orientation={orientation}
      className={className}
      {...props}
    />
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Separator.Props` and the value types
namespace Separator {
  export type Props = SeparatorProps;
  export type Thickness = SeparatorThickness;
  export type LineStyle = SeparatorLineStyle;
}

export { Separator };
