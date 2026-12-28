import { education, personalInfo } from "../../data/portfolio";
import { asset, formatDate } from "../utils";

export function About() {
  return (
    <section id="about" className="section about">
      <div className="about-photo">
        <img src={asset(personalInfo.avatar)} alt={personalInfo.name} />
      </div>

      <div>
        <h2 className="title">
          About <em>me</em>
        </h2>
        <p className="lead">{personalInfo.bio}</p>

        <dl className="facts">
          <dt>Education</dt>
          <dd>
            {education.school}
            <span>
              {education.degree} · {formatDate(education.startDate)} –{" "}
              {formatDate(education.endDate)}
            </span>
          </dd>
        </dl>

        <a className="button" href={asset(personalInfo.resumeUrl)} download>
          Download résumé
        </a>
      </div>
    </section>
  );
}
