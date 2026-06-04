import styles from "./TechStack.module.scss";
const technologies = [
  "HTML5",
  "CSS3",
  "SCSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Redux",
  "Vite",
  "Git"
];
function TechStack() {
  return (
    <section className={styles.stack}>
      <h2>Технологии</h2>
      <div className={styles.list}>
        {technologies.map((tech) => (
          <span
            key={tech}
            className={styles.item}
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}
export default TechStack;
