import type { Lang } from './nour-content';
import { conditionChaptersEn } from './conditions/en';
import { conditionChaptersEs } from './conditions/es';
import { conditionChaptersFr } from './conditions/fr';
import type { ConditionChapter } from './conditions/types';

export const conditionChapters: Record<Lang, ConditionChapter[]> = {
  es: conditionChaptersEs,
  fr: conditionChaptersFr,
  en: conditionChaptersEn,
};

export function normalizeConditionText(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
}

export type { ConditionChapter, ConditionGroup } from './conditions/types';
