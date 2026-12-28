import { skills, type Skill } from "../../data/portfolio";

const groups: { key: Skill["category"]; label: string }[] = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "tools", label: "Tools" },
];

export function Skills() {
  return (
    <section id="skills" className="band">
      <div className="section">
        <h2 className="title">
          What I <em>use</em>
        </h2>

        <div className="skill-grid">
          {groups.map((group) => (
            <div key={group.key} className="skill-card">
              <h3>{group.label}</h3>
              <ul className="tags">
                {skills
                  .filter((skill) => skill.category === group.key)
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
