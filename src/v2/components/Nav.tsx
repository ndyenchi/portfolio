import { useState } from "react";
import { personalInfo } from "../../data/portfolio";

const links = [
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <a href="#top" className="pill brand">
        <span className="brand-mark">yc</span>
        {personalInfo.title}
      </a>

      <div className="nav-right">
        <button
          type="button"
          className="pill menu-button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav className={`pill nav-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="button">
          Contact
        </a>
      </div>
    </header>
  );
}
