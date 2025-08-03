import { HiUser, HiPhone } from "react-icons/hi";
import styles from "./Contact.module.css";

const Contact = ({ contact, onDelete }) => {
  return (
    <li className={styles.item}>
      <p>
        <HiUser /> {contact.name}
      </p>
      <p>
        <HiPhone /> {contact.number}
      </p>
      <button className={styles.first} onClick={() => onDelete(contact.id)}>
        Delete
      </button>
    </li>
  );
};

export default Contact;