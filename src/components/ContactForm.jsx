import * as Yup from "yup";
import { Formik, Form, Field, ErrorMessage } from "formik";

import styles from "./ContactForm.module.css";

const schema = Yup.object({
  name: Yup.string().min(3).max(50).required("Name is required"),
  number: Yup.string().min(3).max(50).required("Number is required"),
});
const initialValues = {
  name: "",
  number: "",
};
const ContactForm = ({ onAdd }) => {
  const handleSubmit = (values, actions) => {
    onAdd(values);
    actions.resetForm();
  };
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={handleSubmit}
    >
      <Form className={styles.form}>
        <label className={styles.inputBlock}>
          Name
          <Field name="name" type="text" />
          <ErrorMessage name="name" component="div" className={styles.error} />
        </label>
        <label className={styles.inputBlock}>
          Number
          <Field name="number" type="text" />
          <ErrorMessage
            name="number"
            component="div"
            className={styles.error}
          />
        </label>
        <button type="submit" className={styles.first}>
          Add Contact
        </button>
      </Form>
    </Formik>
  );
};
export default ContactForm;