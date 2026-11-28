import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { I18nContext, type I18nValue } from "@/lib/i18n-context";
import { type Language, translate } from "@/lib/i18n";

const STORAGE_KEY = "anan-portfolio-language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (
      stored === "en" ||
      stored === "de" ||
      stored === "zh" ||
      stored === "fr"
    )
      setLanguageState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const t = useCallback(
    (text: string) => translate(text, language),
    [language],
  );

  const value = useMemo(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function EnglishOnlyProvider({ children }: { children: ReactNode }) {
  const value = useMemo<I18nValue>(
    () => ({
      language: "en",
      setLanguage: () => undefined,
      t: (text) => text,
    }),
    [],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
