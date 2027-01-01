import { DirectionProvider } from '@base-ui/react/direction-provider';
import { mergeProps } from '@base-ui/react/merge-props';
import { Slider as SliderPrimitive } from '@base-ui/react/slider';
import { useRender } from '@base-ui/react/use-render';
import { createContext, use, useMemo } from 'react';

import { Box } from '../box';

const FULL_SCALE = 100;

type Direction = 'ltr' | 'rtl';

/** What a mark reads from the root that holds it, to place itself on the track. */
type SliderContextValue = {
  min: number;
  max: number;
  dir: Direction | undefined;
};

const SliderContext = createContext<SliderContextValue>({ min: 0, max: FULL_SCALE, dir: undefined });

function Root({ dir, min = 0, max = FULL_SCALE, className, render, ...props }: Root.Props): React.JSX.Element {
  const context = useMemo<SliderContextValue>(() => ({ min, max, dir }), [min, max, dir]);
  const slider = (
    <SliderContext value={context}>
      <SliderPrimitive.Root
        {...props}
        min={min}
        max={max}
        dir={dir}
        data-slider="root"
        className={className}
        render={render ?? <Box pe="sm"/>}
      />
    </SliderContext>
  );
  return dir ? <DirectionProvider direction={dir}>{slider}</DirectionProvider> : slider;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Slider.Root.Props`
namespace Root {
  export type Props = Box.Props & SliderPrimitive.Root.Props<number> & {
    /** Reading direction. Base UI places the thumb and reverses the arrow keys from this, not from the DOM. */
    dir?: Direction;
  };
}

function Control({ className, render, ...props }: Control.Props): React.JSX.Element {
  return <SliderPrimitive.Control data-slider="control" className={className}
  render={render ?? <div />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Slider.Control.Props`
namespace Control {
  export type Props = SliderPrimitive.Control.Props;
}

function Track({ className, render, ...props }: Track.Props): React.JSX.Element {
  return <SliderPrimitive.Track data-slider="track" className={className}
  render={render ?? <div />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Slider.Track.Props`
namespace Track {
  export type Props = SliderPrimitive.Track.Props;
}

function Indicator({ className, render, ...props }: Indicator.Props): React.JSX.Element {
  return <SliderPrimitive.Indicator data-slider="indicator" className={className}
  render={render ?? <div />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Slider.Indicator.Props`
namespace Indicator {
  export type Props = SliderPrimitive.Indicator.Props;
}

function Thumb({ className, render, ...props }: Thumb.Props): React.JSX.Element {
  return <SliderPrimitive.Thumb data-slider="thumb" className={className}
  render={render ?? <div />} {...props} />;
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Slider.Thumb.Props`
namespace Thumb {
  export type Props = SliderPrimitive.Thumb.Props;
}

/** The decorative row of ticks under the track. Put a `Slider.Mark` for each tick in it, inside `Slider.Track`. */
function Marks({ className, render, ...props }: Marks.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      { 'data-slider': 'marks', 'aria-hidden': true, className } as React.ComponentProps<'div'>,
      props,
    ),
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Slider.Marks.Props`
namespace Marks {
  export type Props = useRender.ComponentProps<'div'>;
}

/**
 * One tick, placed from `value` on the scale of the root's `min` and `max`. Ticks do not snap the thumb: use `step`.
 * Put a `Slider.MarkTick`, and a `Slider.MarkLabel` for text under it, inside.
 */
function Mark({ className, render, style, value, ...props }: Mark.Props): React.JSX.Element {
  const { min, max, dir } = use(SliderContext);
  const span = max - min;
  const offset = `${String(span > 0 ? Math.min(FULL_SCALE, Math.max(0, ((value - min) / span) * FULL_SCALE)) : 0)}%`;
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        'data-slider': 'mark',
        'className': className,
        'style': { ...style, ...(dir === 'rtl' ? { right: offset } : { left: offset }) },
      } as React.ComponentProps<'span'>,
      props,
    ),
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Slider.Mark.Props`
namespace Mark {
  export type Props = useRender.ComponentProps<'span'> & {
    /** Where the tick sits, on the same scale as `min` and `max`. */
    value: number;
  };
}

function MarkTick({ className, render, ...props }: MarkTick.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>({ 'data-slider': 'mark-tick', className } as React.ComponentProps<'span'>, props),
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Slider.MarkTick.Props`
namespace MarkTick {
  export type Props = useRender.ComponentProps<'span'>;
}

function MarkLabel({ className, render, ...props }: MarkLabel.Props): React.JSX.Element {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>({ 'data-slider': 'mark-label', className } as React.ComponentProps<'span'>, props),
    render,
  });
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Slider.MarkLabel.Props`
namespace MarkLabel {
  export type Props = useRender.ComponentProps<'span'>;
}

export { Control, Indicator, Mark, MarkLabel, Marks, MarkTick, Root, Thumb, Track };
