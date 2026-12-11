import { DirectionProvider } from '@base-ui/react/direction-provider';
import { Slider as SliderPrimitive } from '@base-ui/react/slider';


const FULL_SCALE = 100;

type SliderMark = {
  /** Where the tick sits, on the same scale as `min` and `max`. */
  value: number;
  /** Text under the tick. Omit it for a bare tick. */
  label?: React.ReactNode;
};

type SliderValueText = (formattedValue: string, value: number, index: number) => string;

type SliderProps = SliderPrimitive.Root.Props<number> & {
  getAriaValueText?: SliderValueText;
  /** Reading direction. Base UI places the thumb and reverses the arrow keys from this, not from the DOM. */
  dir?: 'ltr' | 'rtl';
  /** Ticks under the track, each with an optional label. They are decorative and do not snap the thumb: use `step`. */
  marks?: readonly SliderMark[];
};

function Slider({
  className,
  getAriaValueText,
  dir,
  marks,
  ...props
}: SliderProps): React.JSX.Element {
  const slider = (
    <SliderPrimitive.Root
      {...props}
      dir={dir}
      data-slot="slider"
      data-slider="root"
      className={className}
      data-marks={marks?.length ? '' : undefined}
    >
      <SliderPrimitive.Control data-slider="control">
        <SliderPrimitive.Track data-slider="track">
          <SliderPrimitive.Indicator data-slider="indicator" />
          {marks?.length
            ? <SliderMarks marks={marks} min={props.min ?? 0} max={props.max ?? FULL_SCALE} dir={dir} />
            : null}
          <SliderPrimitive.Thumb
            data-slider="thumb"
            getAriaValueText={getAriaValueText}
          />
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
  return dir ? <DirectionProvider direction={dir}>{slider}</DirectionProvider> : slider;
}

function SliderMarks({ marks, min, max, dir }: {
  marks: readonly SliderMark[];
  min: number;
  max: number;
  dir: SliderProps['dir'];
}): React.JSX.Element {
  const span = max - min;
  return (
    <div data-slider="marks" aria-hidden>
      {marks.map((mark) => {
        const offset = `${String(span > 0 ? Math.min(FULL_SCALE, Math.max(0, ((mark.value - min) / span) * FULL_SCALE)) : 0)}%`;
        return (
          <span
            key={mark.value}
            data-slot="slider-mark"
            data-slider="mark"
            style={dir === 'rtl' ? { right: offset } : { left: offset }}
          >
            <span data-slider="mark-tick" />
            {mark.label === undefined ? null : <span data-slider="mark-label">{mark.label}</span>}
          </span>
        );
      })}
    </div>
  );
}

export { Slider };
export type { SliderMark, SliderProps, SliderValueText };
