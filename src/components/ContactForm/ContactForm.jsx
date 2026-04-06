import css from "./ContactForm.module.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { nanoid } from "nanoid";
import { useId } from "react";

const FeedbackSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
  number: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
});

const initialValue = {
  name: "",
  number: "",
};

const ContactForm = ({ onAdd }) => {
    const nameId = useId();
    const numberId = useId();

  const handleSubmit = (values, actions) => {
    onAdd({
      id: nanoid(),
      name: values.name,
      number: values.number,
    });
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={initialValue}
      onSubmit={handleSubmit}
      validationSchema={FeedbackSchema}
    >
      <Form className={css.contactForm}>
        <div className={css.formField}>
          <label htmlFor={nameId}>Name</label>
          <Field type="text" name="name" id={nameId} className={css.inputs} />
          <ErrorMessage
            name="name"
            component="span"
            className={css.errorMesage}
          />
        </div>
        <div className={css.formField}>
          <label htmlFor={numberId}>Number</label>
          <Field type="text" name="number" id={numberId} className={css.inputs} />
          <ErrorMessage
            name="number"
            component="span"
            className={css.errorMesage}
          />
        </div>

        <button type="submit" className={css.contactAddBtn}>
          Add contact
        </button>
      </Form>
    </Formik>
  );
};

export default ContactForm;
