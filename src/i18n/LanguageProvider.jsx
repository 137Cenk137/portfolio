import { useEffect, useState } from 'react';
import { LanguageContext } from './LanguageContext';

const STORAGE_KEY = 'lang';

const initialLang = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'tr') return saved;
  return navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en';
};

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}
