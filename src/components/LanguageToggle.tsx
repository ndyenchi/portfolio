import { useLanguage } from "../i18n/context";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const next = language === "en" ? "vi" : "en";

  return (
    <button
      type="button"
      onClick={() => setLanguage(next)}
      className="btn-ghost rounded-full p-2 text-sm font-semibold"
      lang={next}
      aria-label={next === "vi" ? "Chuyển sang tiếng Việt" : "Switch to English"}
    >
      {next.toUpperCase()}
    </button>
  );
}
