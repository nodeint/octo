import type { Icon } from '@workspace/ds/icon';
import {
  ArrowRightIcon,
  EyeIcon,
  GlobeIcon,
  KeyRoundIcon,
  LanguagesIcon,
  LockIcon,
  MailIcon,
  PaletteIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from 'lucide-react';

declare module '@workspace/ds/icon/names' {
  interface IconRegistry {
    'arrow-right': true;
    eye: true;
    globe: true;
    'key-round': true;
    languages: true;
    lock: true;
    mail: true;
    palette: true;
    'shield-check': true;
    sparkles: true;
  }
}

/** Glyphs of the icons this app registers in `IconRegistry`; the app's `Icon.Provider` draws them. */
export const extraIcons = {
  'arrow-right': ArrowRightIcon,
  eye: EyeIcon,
  globe: GlobeIcon,
  'key-round': KeyRoundIcon,
  languages: LanguagesIcon,
  lock: LockIcon,
  mail: MailIcon,
  palette: PaletteIcon,
  'shield-check': ShieldCheckIcon,
  sparkles: SparklesIcon,
} as const satisfies Icon.Extra;
