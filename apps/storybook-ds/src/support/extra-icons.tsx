import type { Icon } from '@workspace/ds/icon';
import {
  AppWindowIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BookIcon,
  BuildingIcon,
  CircleHelpIcon,
  CloudIcon,
  Code2Icon,
  CopyIcon,
  DatabaseIcon,
  DownloadIcon,
  EditIcon,
  ExternalLinkIcon,
  EyeIcon,
  FileArchiveIcon,
  FileIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  FolderIcon,
  GlobeIcon,
  GridIcon,
  HashIcon,
  HeartIcon,
  HistoryIcon,
  HomeIcon,
  InboxIcon,
  KeyRoundIcon,
  ListFilterIcon,
  ListIcon,
  LogOutIcon,
  PencilIcon,
  PlusIcon,
  RefreshCwIcon,
  ScissorsIcon,
  SearchIcon,
  Settings2Icon,
  SettingsIcon,
  ShieldCheckIcon,
  SparklesIcon,
  SquareIcon,
  StarIcon,
  TerminalIcon,
  Trash2Icon,
  TrashIcon,
  TypeIcon,
  UserIcon,
  UsersIcon,
  WorkflowIcon,
} from 'lucide-react';

declare module '@workspace/ds/icon/names' {
  interface IconRegistry {
    'app-window': true;
    'arrow-left': true;
    'arrow-right': true;
    book: true;
    building: true;
    'circle-help': true;
    cloud: true;
    'code-2': true;
    copy: true;
    database: true;
    download: true;
    edit: true;
    'external-link': true;
    eye: true;
    file: true;
    'file-archive': true;
    'file-spreadsheet': true;
    'file-text': true;
    folder: true;
    globe: true;
    grid: true;
    hash: true;
    heart: true;
    history: true;
    home: true;
    inbox: true;
    'key-round': true;
    list: true;
    'list-filter': true;
    'log-out': true;
    pencil: true;
    plus: true;
    'refresh-cw': true;
    scissors: true;
    search: true;
    settings: true;
    settings2: true;
    'shield-check': true;
    sparkles: true;
    square: true;
    star: true;
    terminal: true;
    trash: true;
    'trash-2': true;
    type: true;
    user: true;
    users: true;
    workflow: true;
  }
}

/** Glyphs of the icons this app registers in `IconRegistry`; the app's `Icon.Provider` draws them. */
export const extraIcons = {
  'app-window': AppWindowIcon,
  'arrow-left': ArrowLeftIcon,
  'arrow-right': ArrowRightIcon,
  book: BookIcon,
  building: BuildingIcon,
  'circle-help': CircleHelpIcon,
  cloud: CloudIcon,
  'code-2': Code2Icon,
  copy: CopyIcon,
  database: DatabaseIcon,
  download: DownloadIcon,
  edit: EditIcon,
  'external-link': ExternalLinkIcon,
  eye: EyeIcon,
  file: FileIcon,
  'file-archive': FileArchiveIcon,
  'file-spreadsheet': FileSpreadsheetIcon,
  'file-text': FileTextIcon,
  folder: FolderIcon,
  globe: GlobeIcon,
  grid: GridIcon,
  hash: HashIcon,
  heart: HeartIcon,
  history: HistoryIcon,
  home: HomeIcon,
  inbox: InboxIcon,
  'key-round': KeyRoundIcon,
  list: ListIcon,
  'list-filter': ListFilterIcon,
  'log-out': LogOutIcon,
  pencil: PencilIcon,
  plus: PlusIcon,
  'refresh-cw': RefreshCwIcon,
  scissors: ScissorsIcon,
  search: SearchIcon,
  settings: SettingsIcon,
  settings2: Settings2Icon,
  'shield-check': ShieldCheckIcon,
  sparkles: SparklesIcon,
  square: SquareIcon,
  star: StarIcon,
  terminal: TerminalIcon,
  trash: TrashIcon,
  'trash-2': Trash2Icon,
  type: TypeIcon,
  user: UserIcon,
  users: UsersIcon,
  workflow: WorkflowIcon,
} as const satisfies Icon.Extra;
