import { createContext, useContext } from "react";
import { content } from "./content";
import { ui, type Language } from "./ui";

export const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
}>({ language: "en", setLanguage: () => {} });

export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext);

  const formatDate = (value: string) => {
    if (value.toLowerCase() === "present") return ui[language].experience.present;

    const [year, month] = value.split("-");
    if (language === "vi") return `${month.padStart(2, "0")}/${year}`;

    return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return {
    language,
    setLanguage,
    formatDate,
    t: ui[language],
    data: content[language],
  };
}
