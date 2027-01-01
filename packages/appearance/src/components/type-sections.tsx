import { TYPE_SECTIONS } from '../model';
import { AxisSections } from './axis-sections';

/** The Type group: one accordion section each for heading, content and mono axes. */
export function TypeSections(): React.JSX.Element {
  return <AxisSections sections={TYPE_SECTIONS} defaultOpen={['content']} />;
}
