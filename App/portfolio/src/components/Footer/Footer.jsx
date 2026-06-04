import styles from "./Footer.module.scss";
function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>
          © 2026 Frontend Developer Portfolio
        </p>
      </div>
    </footer>
  );
}
export default Footer;