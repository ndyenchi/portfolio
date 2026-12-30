import { useLanguage } from "../../i18n/context";

export function Experience() {
  const { t, data, formatDate } = useLanguage();

  return (
    <section id="experience" className="section">
      <h2 className="title">
        {t.experience.title} <em>{t.experience.accent}</em>
      </h2>

      {data.experiences.map((job) => (
        <article key={job.id} className="job">
          <div className="job-meta">
            <h3>{job.company}</h3>
            <p>
              {formatDate(job.startDate)} – {formatDate(job.endDate)}
            </p>
            <p>{job.location}</p>
          </div>

          <div>
            <h4>{job.position}</h4>
            <ul className="bullets">
              {job.description.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="tags">
              {job.technologies.filter(Boolean).map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
