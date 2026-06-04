
export const validateForm = (values) => {
    const errors = {};
    if (!values.name.trim()) {
      errors.name = "Введите имя";
    }
    if (!values.email.trim()) {
      errors.email = "Введите email";
    } else {
      const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(values.email)) {
        errors.email = "Некорректный email";
      }
    }
    if (!values.message.trim()) {
      errors.message = "Введите сообщение";
    }
    return errors;
  };