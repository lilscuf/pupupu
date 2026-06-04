import { useState } from "react";
import { validateForm } from "../../utils/validateForm";
import styles from "./ContactForm.module.scss";
function ContactForm() {
  const [values, setValues] =
    useState({
      name: "",
      email: "",
      message: ""
    });
  const [errors, setErrors] =
    useState({});
  const [success, setSuccess] =
    useState(false);
  const handleChange = (event) => {
    const { name, value } =
      event.target;
    setValues((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors =
      validateForm(values);
    if (
      Object.keys(validationErrors).length
    ) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSuccess(true);
    setValues({
      name: "",
      email: "",
      message: ""
    });
  };
  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        name="name"
        placeholder="Ваше имя"
        value={values.name}
        onChange={handleChange}
      />
      {errors.name && (
        <span>{errors.name}</span>
      )}
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={values.email}
        onChange={handleChange}
      />
      {errors.email && (
        <span>{errors.email}</span>
      )}
      <textarea
        name="message"
        placeholder="Сообщение"
        rows="5"
        value={values.message}
        onChange={handleChange}
      />
      {errors.message && (
        <span>{errors.message}</span>
      )}
      <button type="submit">
        Отправить
      </button>
      {success && (
        <p>
          Сообщение успешно отправлено
        </p>
      )}
    </form>
  );
}
export default ContactForm;