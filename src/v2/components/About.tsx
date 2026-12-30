import { useLanguage } from "../../i18n/context";
import { personalInfo } from "../../data/portfolio";
import { asset } from "../utils";

export function About() {
  const { t, data, formatDate } = useLanguage();
  const { education } = data;

  return (
    <section id="about" className="section about">
      <div className="about-photo">
        <img src={asset(personalInfo.avatar)} alt={personalInfo.name} />
      </div>

      <div>
        <h2 className="title">
          {t.about.title} <em>{t.about.accent}</em>
        </h2>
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
    </section>
  );
}
