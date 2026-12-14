import type { DiceBearStyleId } from './avatar';

export type AppPage =
  | 'gallery'
  | 'studio'
  | 'character'
  | 'monograph'
  | 'architecture'
  | 'archive';

export interface AppRoute {
  page: AppPage;
  styleId?: DiceBearStyleId;
  seed?: string;
}
