import type { Icon } from '@workspace/ds/icon';
import {
  ArrowRightIcon,
  BookmarkIcon,
  EyeIcon,
  FolderIcon,
  GlobeIcon,
  HistoryIcon,
  HouseIcon,
  ImageIcon,
  KeyRoundIcon,
  LanguagesIcon,
  LayoutGridIcon,
  LockIcon,
  MailIcon,
  MicIcon,
  PaletteIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SquarePenIcon,
} from 'lucide-react';

declare module '@workspace/ds/icon/names' {
  interface IconRegistry {
    'arrow-right': true;
    bookmark: true;
    eye: true;
    folder: true;
    globe: true;
    history: true;
    house: true;
    image: true;
    'key-round': true;
    languages: true;
    'layout-grid': true;
    lock: true;
    mail: true;
    mic: true;
    palette: true;
    search: true;
    settings: true;
    'shield-check': true;
    sparkles: true;
    'square-pen': true;
  }
}

/** Glyphs of the icons this app registers in `IconRegistry`; the app's `Icon.Provider` draws them. */
export const extraIcons = {
  'arrow-right': ArrowRightIcon,
  bookmark: BookmarkIcon,
  eye: EyeIcon,
  folder: FolderIcon,
  globe: GlobeIcon,
  history: HistoryIcon,
  house: HouseIcon,
  image: ImageIcon,
  'key-round': KeyRoundIcon,
  languages: LanguagesIcon,
  'layout-grid': LayoutGridIcon,
  lock: LockIcon,
  mail: MailIcon,
  mic: MicIcon,
  palette: PaletteIcon,
  search: SearchIcon,
  settings: SettingsIcon,
  'shield-check': ShieldCheckIcon,
  sparkles: SparklesIcon,
  'square-pen': SquarePenIcon,
} as const satisfies Icon.Extra;
