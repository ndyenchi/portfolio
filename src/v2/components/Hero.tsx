import { useLanguage } from "../../i18n/context";
import { personalInfo } from "../../data/portfolio";
import { asset, } from "../utils";

export function Hero() {
  const { t, data, formatDate } = useLanguage();
  const { education } = data;

  return (
    <section id="top" className="hero">
      <div className="stripes stripes-left" aria-hidden="true" />
      <div className="stripes stripes-right" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-intro">
          <h1 className="hero-name">
            <span>Nguyen Do</span>
            <span>Yen Chi</span>
          </h1>
          <p className="lead">{data.bio}</p>

          <dl className="facts">
            <dt>{t.about.education}</dt>
            <dd>
              {education.school}
              <span>
                {education.degree} · {formatDate(education.startDate)} –{" "}
                {formatDate(education.endDate)}
              </span>
            </dd>
          </dl>

          <a className="button" href={asset(personalInfo.resumeUrl)} download>
            {t.about.resume}
          </a>
        </div>

        <div className="hero-visual">
          <svg className="orb" viewBox="0 0 400 400" aria-hidden="true">
            <defs>
              <clipPath id="orb-clip">
                <circle cx="200" cy="200" r="200" />
              </clipPath>
              <filter id="orb-blotch">
                <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="5" seed="7" />
                <feColorMatrix values="0 0 0 0 0.62  0 0 0 0 0.64  0 0 0 0 0.42  1.6 0 0 0 -0.55" />
              </filter>
              <filter id="orb-grain">
                <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="3" />
                <feColorMatrix values="0 0 0 0 0.84  0 0 0 0 0.89  0 0 0 0 0.78  2.2 0 0 0 -0.95" />
              </filter>
            </defs>
            <g clipPath="url(#orb-clip)">
              <rect width="400" height="400" fill="#7d9769" />
              <rect width="400" height="400" filter="url(#orb-blotch)" />
              <rect width="400" height="400" filter="url(#orb-grain)" />
            </g>
          </svg>

          <div className="hero-photo">
            <img src={asset(personalInfo.avatar)} alt={personalInfo.name} />
          </div>
        </div>
      </div>
    </section>
  );
}
