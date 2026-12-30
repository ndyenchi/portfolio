import { useLanguage } from "../../i18n/context";
import { skills } from "../../data/portfolio";

const groups = ["frontend", "backend", "tools"] as const;

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="band">
      <div className="section">
        <h2 className="title">
          {t.skills.title} <em>{t.skills.accent}</em>
        </h2>

        <div className="skill-grid">
          {groups.map((group) => (
            <div key={group} className="skill-card">
              <h3>{t.skills[group]}</h3>
              <ul className="tags">
                {skills
                  .filter((skill) => skill.category === group)
                  .map((skill) => (
                    <li key={skill.name}>{skill.name}</li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
