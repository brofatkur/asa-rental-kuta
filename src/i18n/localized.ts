import { Language } from '../types';

export type LocalizedString = Record<Language, string>;

export function loc(language: Language, values: LocalizedString): string {
  return values[language] || values.en || values.id;
}
