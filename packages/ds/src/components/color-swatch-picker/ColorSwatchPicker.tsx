'use client';

import { createContext, useContext } from 'react';
import {
  ColorSwatch as SwatchPrimitive,
  ColorSwatchPicker as PickerPrimitive,
  ColorSwatchPickerItem as ItemPrimitive,
} from 'react-aria-components';

import { Control } from '../control';
import { Icon } from '../icon';
import { getMarkTone } from './markTone';

type Size = Exclude<Control.Size, 'xs'>;

type ColorSwatchPickerContextValue = {
  readonly size: Size;
  readonly radius: Control.Radius | undefined;
};

const ColorSwatchPickerContext = createContext<ColorSwatchPickerContextValue | null>(null);

function useColorSwatchPicker(): ColorSwatchPickerContextValue {
  const context = useContext(ColorSwatchPickerContext);
  if (!context) throw new Error('[ColorSwatchPicker] Item must be inside ColorSwatchPicker.Root.');
  return context;
}

/**
 * A list of swatches that picks one color. Without `value` and `defaultValue` the value is black, so a black swatch
 * shows as selected.
 */
function Root({ size = 'md', radius, ...props }: Root.Props): React.JSX.Element {
  // Outside the react-aria picker, so the items also read it while react-aria builds its collection.
  return (
    <ColorSwatchPickerContext.Provider value={{ size, radius }}>
      <PickerPrimitive data-color-swatch-picker="root" {...props} />
    </ColorSwatchPickerContext.Provider>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ColorSwatchPicker.Root.Props`
namespace Root {
  export type Props = Omit<React.ComponentProps<typeof PickerPrimitive>, 'className' | 'render'> & {
    className?: string;
    /** The height and side of every swatch, as on an `Control`. Defaults to `md`. */
    size?: Size;
    /** The corner radius of every swatch; `pill` makes circles. Without it the radius follows `size`. */
    radius?: Control.Radius;
  };
}

/** One swatch. `color` must be unique in its picker. */
function Item({ colorName, ...props }: Item.Props): React.JSX.Element {
  const { size, radius } = useColorSwatchPicker();
  return (
    <ItemPrimitive
      {...props}
      render={(domProps) => (
        <Control.Action
          {...domProps}
          data-color-swatch-picker="item"
          variant="base"
          bordered={false}
          shape="icon"
          size={size}
          radius={radius}
        />
      )}
    >
      {({ color, isSelected }) => (
        <>
          <SwatchPrimitive
            data-color-swatch-picker="swatch"
            data-translucent={color.getChannelValue('alpha') < 1 ? '' : undefined}
            colorName={colorName}
          />
          {isSelected && (
            <Icon
              name="check"
              aria-hidden="true"
              data-color-swatch-picker="mark"
              data-mark-tone={getMarkTone(color)}
            />
          )}
        </>
      )}
    </ItemPrimitive>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `ColorSwatchPicker.Item.Props`
namespace Item {
  export type Props = Omit<React.ComponentProps<typeof ItemPrimitive>, 'children' | 'className' | 'render'> & {
    className?: string;
    /** Names the color for assistive technology, instead of the description react-aria generates. */
    colorName?: string;
  };
}

export type { Size };
export { Item, Root };
