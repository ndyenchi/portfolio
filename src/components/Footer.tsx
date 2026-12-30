import { useLanguage } from "../i18n/context";
import { personalInfo } from "../data/portfolio";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-12">
      <div className="container-custom">
        <div className="flex flex-col items-center gap-8">
          {/* Copyright */}
          <div className="text-center">
            <p className="text-sm text-text-secondary">
              © {currentYear} {personalInfo.name}. {t.v1.footer.rights}
            </p>
            <p className="text-xs text-text-tertiary mt-1">
              {t.v1.footer.builtWith}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
