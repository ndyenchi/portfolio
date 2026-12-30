import { useLanguage } from "../../i18n/context";
import { useState } from "react";

const links = ["about", "work", "experience", "skills"] as const;
const languages = ["en", "vi"] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const { t, data, language, setLanguage } = useLanguage();

  return (
    <header className="nav">
      <a href="#top" className="pill brand">
        <span className="brand-mark">yc</span>
        <span className="brand-role">{data.role}</span>
      </a>

      <div className="nav-right">
        <div className="pill language" role="group" aria-label={t.nav.language}>
          {languages.map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={language === code}
              onClick={() => setLanguage(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="pill menu-button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? t.nav.close : t.nav.menu}
        </button>
        <nav className={`pill nav-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <a key={link} href={`#${link}`} onClick={() => setOpen(false)}>
              {t.nav[link]}
            </a>
          ))}
        </nav>
        <a href="#contact" className="button">
          {t.nav.contact}
        </a>
      </div>
    </header>
  );
}
