import ContactForm from "../../components/ContactForm/ContactForm";
import styles from "./Contacts.module.scss";

function Contacts() {
  return (
    <section className={styles.contacts}>
      <div className="container">
        <h1>Контакты</h1>

        <ContactForm />
      </div>
    </section>
  );
}

export default Contacts;