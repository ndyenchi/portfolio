import { projects } from "../../data/portfolio";
import { asset } from "../utils";

export function Work() {
  return (
    <section id="work" className="band">
      <div className="section">
        <h2 className="title">
          Selected <em>work</em>
        </h2>

        {projects.map((project) => {
          const [first, ...rest] = project.highlights;

          return (
            <article key={project.id} className="project">
              <a
                className="project-image"
                href={asset(project.images[0])}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open screenshot of ${project.title}`}
              >
                <img src={asset(project.images[0])} alt="" loading="lazy" />
              </a>

              <div>
                <h3>{project.title}</h3>
                <p>{project.description ?? first}</p>

                <details>
                  <summary>Details</summary>
                  <ul>
                    {(project.description ? project.highlights : rest).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>

                <ul className="tags">
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="links">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        Live demo ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        Source code ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
