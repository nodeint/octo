import { Icon } from '../icon';

/** The icon scale, so a spinner sits beside an `Icon` of the same step. */
type SpinnerSize = Icon.Size;

/**
 * `ring` is an arc that turns. `spokes` is a wheel of bars whose fade chases around it.
 * `dots` is a row of three dots that pulse in turn. `pulse` is a disc that swells and fades.
 */
type SpinnerVariant = 'ring' | 'spokes' | 'dots' | 'pulse';

type SpinnerProps = Omit<React.ComponentProps<'svg'>, 'name' | 'children'> & {
  /** The shape. Default `ring`. */
  variant?: SpinnerVariant;
  /**
   * The icon step it is drawn at, Default `md`.
   * A recipe that sets `--icon-size` on a parent wins over it.
   */
  size?: SpinnerSize;
};

const SPOKE_COUNT = 8;
const FULL_TURN = 360;
const DOT_COUNT = 3;
const DOT_START = 5;
const DOT_GAP = 7;
const DOT_DELAY = 0.15;

function Shape({ variant }: { variant: SpinnerVariant }): React.JSX.Element {
  switch (variant) {
    case 'spokes':
      return (
        <>
          {Array.from({ length: SPOKE_COUNT }, (_, index) => (
            <line
              key={index}
              x1="12"
              y1="3"
              x2="12"
              y2="7"
              transform={`rotate(${(FULL_TURN / SPOKE_COUNT) * index} 12 12)`}
              style={{ animationDelay: `${(index / SPOKE_COUNT) - 1}s` }}
            />
          ))}
        </>
      );
    case 'dots':
      return (
        <>
          {Array.from({ length: DOT_COUNT }, (_, index) => (
            <circle
              key={index}
              cx={DOT_START + index * DOT_GAP}
              cy="12"
              r="2.5"
              style={{ animationDelay: `${index * DOT_DELAY}s` }}
            />
          ))}
        </>
      );
    case 'pulse':
      return <circle cx="12" cy="12" r="9" />;
    case 'ring':
      return <path d="M21 12a9 9 0 1 1-6.219-8.56" />;
  }
}

/**
 * A drawn indicator that tells the user a wait is under way. It is announced as a status named "Loading".
 * It draws its own SVG in `currentColor`, so it needs no icon pack. Pass `aria-label` to translate or reword
 * the name. Pass `aria-hidden="true"` where the surrounding text already says the wait, such as a button labelled
 * "Loading...", or where many spinners would announce at once.
 * `role` is fixed. Use `Skeleton` instead when the shape of the content that loads is known.
 */
function Spinner({ className, variant = 'ring', size = 'md', ...props }: Spinner.Props): React.JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-label="Loading"
      {...props}
      data-spinner="root"
      data-variant={variant}
      data-size={size}
      role="status"
      className={className}
    >
      <Shape variant={variant} />
    </svg>
  );
}

// eslint-disable-next-line @typescript-eslint/no-namespace -- types only: gives `Spinner.Props` and the value types
namespace Spinner {
  export type Props = SpinnerProps;
  export type Size = SpinnerSize;
  export type Variant = SpinnerVariant;
}

export { Spinner };
