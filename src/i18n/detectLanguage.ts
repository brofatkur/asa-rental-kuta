import { Language } from '../types';

export const LANGUAGE_STORAGE_KEY = 'asa_kuta_lang';
export const SUPPORTED_LANGUAGES: Language[] = ['id', 'en', 'cn', 'ar'];

export function isLanguage(value: string | null | undefined): value is Language {
  return value === 'id' || value === 'en' || value === 'cn' || value === 'ar';
}

export function htmlLangFor(language: Language): string {
  return language === 'cn' ? 'zh' : language;
}

export function ogLocaleFor(language: Language): string {
  switch (language) {
    case 'id':
      return 'id_ID';
    case 'cn':
      return 'zh_CN';
    case 'ar':
      return 'ar_SA';
    default:
      return 'en_US';
  }
}

function mapLocaleTag(tag: string): Language | null {
  const normalized = tag.trim().toLowerCase().replace('_', '-');
  if (!normalized) return null;
  const primary = normalized.split('-')[0];
  if (primary === 'ar') return 'ar';
  if (primary === 'zh') return 'cn';
  if (primary === 'id' || primary === 'in') return 'id';
  return 'en';
}

export function detectLanguageFromNavigator(): Language {
  if (typeof navigator === 'undefined') {
    return 'en';
  }

  const candidates: string[] = [];
  if (Array.isArray(navigator.languages)) {
    candidates.push(...navigator.languages);
  }
  if (navigator.language) {
    candidates.push(navigator.language);
  }

  for (const candidate of candidates) {
    const mapped = mapLocaleTag(candidate);
    if (mapped) return mapped;
  }

  return 'en';
}

export function resolveInitialLanguage(): Language {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (isLanguage(saved)) return saved;
    }
  } catch {
    // Ignore storage access issues (private mode, crawlers).
  }

  return detectLanguageFromNavigator();
}

export function applyDocumentLanguage(language: Language): void {
  if (typeof document === 'undefined') return;

  document.documentElement.lang = htmlLangFor(language);
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.setAttribute('data-asa-lang', language);

  const locale = ogLocaleFor(language);
  let ogLocale = document.querySelector('meta[property="og:locale"]');
  if (!ogLocale) {
    ogLocale = document.createElement('meta');
    ogLocale.setAttribute('property', 'og:locale');
    document.head.appendChild(ogLocale);
  }
  ogLocale.setAttribute('content', locale);
}
