import type { Icon } from '@workspace/ds/icon';
import {
  ArrowRightIcon,
  BellIcon,
  BotIcon,
  BoxIcon,
  BuildingIcon,
  DownloadIcon,
  EditIcon,
  EyeIcon,
  FileTextIcon,
  FolderIcon,
  GridIcon,
  HistoryIcon,
  HomeIcon,
  KeyRoundIcon,
  ListFilterIcon,
  ListIcon,
  LogInIcon,
  LogOutIcon,
  PaletteIcon,
  PencilIcon,
  PlayIcon,
  PlusIcon,
  RefreshCwIcon,
  RotateCcwIcon,
  SearchIcon,
  Settings2Icon,
  SettingsIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SquareIcon,
  StarIcon,
  TagIcon,
  TerminalIcon,
  Trash2Icon,
  UserIcon,
  UserRoundIcon,
  UsersIcon,
  WifiOffIcon,
} from 'lucide-react';

declare module '@workspace/ds/icon/names' {
  interface IconRegistry {
    'arrow-right': true;
    bell: true;
    bot: true;
    box: true;
    building: true;
    download: true;
    edit: true;
    eye: true;
    'file-text': true;
    folder: true;
    grid: true;
    history: true;
    home: true;
    'key-round': true;
    list: true;
    'list-filter': true;
    'log-in': true;
    'log-out': true;
    palette: true;
    pencil: true;
    play: true;
    plus: true;
    'refresh-cw': true;
    'rotate-ccw': true;
    search: true;
    settings: true;
    settings2: true;
    'shield-check': true;
    sparkles: true;
    square: true;
    star: true;
    tag: true;
    terminal: true;
    'trash-2': true;
    user: true;
    'user-round': true;
    users: true;
    'wifi-off': true;
  }
}

/** Glyphs of the icons this app registers in `IconRegistry`; the app's `Icon.Provider` draws them. */
export const extraIcons = {
  'arrow-right': ArrowRightIcon,
  bell: BellIcon,
  bot: BotIcon,
  box: BoxIcon,
  building: BuildingIcon,
  download: DownloadIcon,
  edit: EditIcon,
  eye: EyeIcon,
  'file-text': FileTextIcon,
  folder: FolderIcon,
  grid: GridIcon,
  history: HistoryIcon,
  home: HomeIcon,
  'key-round': KeyRoundIcon,
  list: ListIcon,
  'list-filter': ListFilterIcon,
  'log-in': LogInIcon,
  'log-out': LogOutIcon,
  palette: PaletteIcon,
  pencil: PencilIcon,
  play: PlayIcon,
  plus: PlusIcon,
  'refresh-cw': RefreshCwIcon,
  'rotate-ccw': RotateCcwIcon,
  search: SearchIcon,
  settings: SettingsIcon,
  settings2: Settings2Icon,
  'shield-check': ShieldCheckIcon,
  sparkles: SparklesIcon,
  square: SquareIcon,
  star: StarIcon,
  tag: TagIcon,
  terminal: TerminalIcon,
  'trash-2': Trash2Icon,
  user: UserIcon,
  'user-round': UserRoundIcon,
  users: UsersIcon,
  'wifi-off': WifiOffIcon,
} as const satisfies Icon.Extra;
