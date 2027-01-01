import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Language } from '../types';
import {
  LANGUAGE_STORAGE_KEY,
  applyDocumentLanguage,
  resolveInitialLanguage,
} from '../i18n/detectLanguage';
import { translate } from '../i18n/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const initialLanguage = resolveInitialLanguage();
if (typeof document !== 'undefined') {
  applyDocumentLanguage(initialLanguage);
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(initialLanguage);

  useEffect(() => {
    applyDocumentLanguage(language);
  }, [language]);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access issues.
    }
    applyDocumentLanguage(lang);
  };

  const t = (key: string, vars?: Record<string, string | number>): string => {
    return translate(language, key, vars);
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
