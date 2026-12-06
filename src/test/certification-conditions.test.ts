import { describe, expect, it } from 'vitest';
import { conditionChapters, normalizeConditionText } from '@/lib/certification-conditions';

const languages = ['es', 'fr', 'en'] as const;

describe('Certification conditions', () => {
  it('provides the same nine complete chapters in every language', () => {
    const expected = conditionChapters.es;
    expect(expected).toHaveLength(9);
    expect(expected.map((chapter) => chapter.id)).toEqual([
      'hygiene', 'slaughter', 'control', 'certification', 'controller-hygiene',
      'bovine-ovine', 'poultry', 'processing', 'animal-welfare',
    ]);

    for (const language of languages) {
      const actual = conditionChapters[language];
      expect(actual.map((chapter) => chapter.id)).toEqual(expected.map((chapter) => chapter.id));
      expect(actual.map((chapter) => chapter.groups.map((group) => group.id))).toEqual(
        expected.map((chapter) => chapter.groups.map((group) => group.id)),
      );
      expect(actual.map((chapter) => chapter.groups.map((group) => group.items.length))).toEqual(
        expected.map((chapter) => chapter.groups.map((group) => group.items.length)),
      );
      expect(actual.flatMap((chapter) => chapter.groups).every((group) => group.title && group.items.every(Boolean))).toBe(true);
    }
  });

  it('finds accented conditions regardless of accents or letter case', () => {
    expect(normalizeConditionText('  HIGIENE y TRÁQUEA  ')).toBe('higiene y traquea');
    expect(normalizeConditionText('électronarcose')).toBe('electronarcose');
  });
});
