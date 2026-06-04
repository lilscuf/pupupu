import { useState } from "react";
import projects from "../../data/projects.json";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import styles from "./Projects.module.scss";
function Projects() {
  const [filter, setFilter] = useState("All");
  const technologies = [
    "All",
    ...new Set(
      projects.flatMap(
        (project) => project.technologies
      )
    )
  ];
  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) =>
          project.technologies.includes(filter)
        );
  return (
    <section className={styles.projects}>
      <div className="container">
        <h1>Мои проекты</h1>
        <div className={styles.filters}>
          {technologies.map((tech) => (
            <button
              key={tech}
              onClick={() =>
                setFilter(tech)
              }
            >
              {tech}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
export default Projects
