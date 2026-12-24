import { createContext, useContext } from 'react';
import { pick } from './pick';

export { pick };

export const LanguageContext = createContext({ lang: 'en' });

export const useLanguage = () => useContext(LanguageContext);
