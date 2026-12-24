'use client';

import { LanguageContext } from './LanguageContext';

export default function LanguageProvider({ locale, children }) {
  return <LanguageContext.Provider value={{ lang: locale }}>{children}</LanguageContext.Provider>;
}
