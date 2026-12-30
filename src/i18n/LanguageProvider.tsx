import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext } from "./context";
import { ui, type Language } from "./ui";

const STORAGE_KEY = "portfolio-language";

/** A saved choice wins; otherwise follow the browser language. */
function initialLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "vi") return saved;
  return navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en";
}

export function LanguageProvider({
  children,
  titles = { en: ui.en.pageTitle, vi: ui.vi.pageTitle },
}: {
  children: ReactNode;
  titles?: Record<Language, string>;
}) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  const setLanguage = (next: Language) => {
    localStorage.setItem(STORAGE_KEY, next);
    setLanguageState(next);
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = titles[language];
  }, [language, titles]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
