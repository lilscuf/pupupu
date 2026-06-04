import styles from "./ProjectCard.module.scss";
function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <img
        src={project.image}
        alt={project.title}
      />
      <div className={styles.content}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className={styles.tech}>
          {project.technologies.map((item) => (
            <span key={item}>
              {item}
            </span>
          ))}
        </div>
        <div className={styles.links}>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
          >
            Demo
          </a>
        </div>
      </div>
    </article>
  );
}
export default ProjectCard;
