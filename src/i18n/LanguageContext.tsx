import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { LanguageCode } from '../types';
import { kioskStorage } from '../services/storage';
import { TRANSLATIONS, SPEECH_LOCALES, TranslationDict } from './translations';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDict;
  speechLocale: string;
  localizeCrop: (crop: string) => string;
  localizeStage: (stage: string) => string;
  localizeSymptom: (symptom: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => kioskStorage.getLanguage());

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    kioskStorage.setLanguage(lang);
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const t = TRANSLATIONS[language] || TRANSLATIONS.en;
    return {
      language,
      setLanguage,
      t,
      speechLocale: SPEECH_LOCALES[language] || 'en-IN',
      localizeCrop: (crop: string) => t.cropNames[crop] || crop,
      localizeStage: (stage: string) => t.stageNames[stage] || stage,
      localizeSymptom: (symptom: string) => t.symptomNames[symptom] || symptom,
    };
  }, [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
