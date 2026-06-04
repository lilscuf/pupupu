
import TechStack from "../../components/TechStack/TechStack";
import styles from "./Home.module.scss";
function Home() {
  return (
    <section className={styles.home}>
      <div className="container">
        <h1>
          Frontend React Developer
        </h1>
        <p>
          Создаю современные
          SPA-приложения и адаптивные сайты.
        </p>
        <TechStack />
      </div>
    </section>
  );
}
export default Home;