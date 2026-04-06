import css from "./Contact.module.css";
// telefon ikonu
import { BsFillTelephoneFill } from "react-icons/bs";
// username ikonu
import { FaUserLarge } from "react-icons/fa6";

const Contact = ({ name, telNumber, onDelete }) => {
  return (
    <div className={css.contact}>
      <div className={css.contactInfo} >
        <p className={css.contactName}>
          <FaUserLarge className={css.nameIcon} /> {name}
        </p>
        <p className={css.contactNumber}>
          <BsFillTelephoneFill className={css.numberIcon} /> {telNumber}{" "}
        </p>
      </div>
      <button onClick={onDelete} className={css.contactBtn}>
        Delete
      </button>
    </div>
  );
};

export default Contact;
