import { useLanguage } from "../../i18n/context";
import { contactInfo, personalInfo } from "../../data/portfolio";

export function Contact() {
  const { t, data } = useLanguage();

  return (
    <footer id="contact" className="contact">
      <h2 className="title">
        {t.contact.title} <em>{t.contact.accent}</em>.
      </h2>

      <a className="contact-email" href={`mailto:${contactInfo.email}`}>
        {contactInfo.email}
      </a>

      <div className="contact-links">
        {contactInfo.phone && (
          <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>{contactInfo.phone}</a>
        )}
        {contactInfo.linkedin && (
          <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        )}
        {contactInfo.github && (
          <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        )}
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} {personalInfo.name} · {data.location}
      </p>
    </footer>
  );
}
