import { NavLink } from "react-router-dom";
import styles from "./Header.module.scss";
function Header() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.logo}>
            Portfolio
          </div>
          <nav className={styles.nav}>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? styles.active : ""
              }
            >
              Главная
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                isActive ? styles.active : ""
              }
            >
              Проекты
            </NavLink>
            <NavLink
              to="/contacts"
              className={({ isActive }) =>
                isActive ? styles.active : ""
              }
            >
              Контакты
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}
export default Header;