import { ColorSwatchPicker } from '@workspace/ds/color-swatch-picker';

type HuePickerProps = Readonly<{
  'aria-label': string
  /** The color of each hue, as a hex string. */
  swatches: Readonly<Record<string, string>>
  value: string
  onValueChange: (hue: string) => void
}>;

/** One swatch per hue, picked by the hue's name rather than its color. */
export function HuePicker({ swatches, value, onValueChange, ...props }: HuePickerProps): React.JSX.Element {
  const hues = Object.entries(swatches);
  return (
    <ColorSwatchPicker.Root
      size="sm"
      radius="pill"
      value={swatches[value]}
      onChange={(color) => {
        const picked = color.toString('hex').toLowerCase();
        const match = hues.find(([, swatch]) => swatch.toLowerCase() === picked);
        if (match !== undefined) {
          onValueChange(match[0]);
        }
      }}
      {...props}
    >
      {hues.map(([hue, swatch]) => (
        <ColorSwatchPicker.Item key={hue} color={swatch} colorName={hue} />
      ))}
    </ColorSwatchPicker.Root>
  );
}
