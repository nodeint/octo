import { SHAPE_SECTIONS } from '../model';
import { AxisSections } from './axis-sections';

/** The Shape group: one accordion section each for control and layout axes. */
export function ShapeSections(): React.JSX.Element {
  return <AxisSections sections={SHAPE_SECTIONS} defaultOpen={['control', 'layout']} />;
}
