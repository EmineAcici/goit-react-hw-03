import Contact from "../Contact/Contact";
import css from "./ContactList.module.css"

const ContactList = ({ contacts, deleteContact }) => {
  return (
    <div className={css.ContactList} >
      {contacts.map((contact) => {
        return (
          <Contact
            key={contact.id}
            name={contact.name}
            telNumber={contact.number}
            onDelete={() => deleteContact(contact.id)}
          />
        );
      })}
    </div>
  );
};

export default ContactList;
