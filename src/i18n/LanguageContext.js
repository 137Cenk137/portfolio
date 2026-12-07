import { createContext, useContext } from 'react';

export const LanguageContext = createContext({ lang: 'en', setLang: () => {} });

export const useLanguage = () => useContext(LanguageContext);

/** Pick the current language's text from a { en, tr } object (plain strings pass through). */
export const pick = (value, lang) =>
  value && typeof value === 'object' && !Array.isArray(value) ? value[lang] ?? value.en : value;
