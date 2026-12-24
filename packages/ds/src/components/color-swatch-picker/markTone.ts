type RgbaChannel = 'red' | 'green' | 'blue' | 'alpha';

/** The part of a React Aria `Color` that the mark tone reads. */
type RgbaReadable = {
  toFormat: (format: 'rgba') => { getChannelValue: (channel: RgbaChannel) => number };
};

type MarkTone = 'light' | 'dark';

/** Screen luminance at which black and white have equal APCA contrast. */
const EQUAL_CONTRAST_LUMINANCE = 0.342;
const CHANNEL_MAX = 255;
/** The exponent and the channel weights of APCA's screen luminance. */
const TRANSFER_EXPONENT = 2.4;
const RED_WEIGHT = 0.2126729;
const GREEN_WEIGHT = 0.7151522;
const BLUE_WEIGHT = 0.072175;

/** The tone of a mark drawn on a color: the one of white and black that has the higher APCA contrast on it. */
export function getMarkTone(color: RgbaReadable): MarkTone {
  const rgba = color.toFormat('rgba');
  const alpha = rgba.getChannelValue('alpha');
  // A translucent color is drawn over a light backdrop, so it is judged blended over white.
  const linearize = (channel: RgbaChannel): number =>
    ((rgba.getChannelValue(channel) * alpha + CHANNEL_MAX * (1 - alpha)) / CHANNEL_MAX) ** TRANSFER_EXPONENT;
  const luminance = RED_WEIGHT * linearize('red') + GREEN_WEIGHT * linearize('green') + BLUE_WEIGHT * linearize('blue');
  return luminance > EQUAL_CONTRAST_LUMINANCE ? 'dark' : 'light';
}
