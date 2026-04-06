import "./App.css";
import contactsData from "./contacts.json";

import { useState } from "react";

import ContactForm from "./components/ContactForm/ContactForm.jsx";
import SearchBox from "./components/SearchBox/SearchBox.jsx";
import ContactList from "./components/ContactList/ContactList.jsx";

function App() {
  const [contacts, setContacts] = useState(contactsData);
  const [filter, setFilter] = useState("");

  const deleteContacts = (contactId) => {
    setContacts(contacts.filter((c) => c.id !== contactId));
  };

  const visibleContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase()),
  );

  const addContact = (newContact) => {
    setContacts((prevCoacts) => {
      return [...prevCoacts, newContact];
    });
  };

  return (
    <>
      <div>
        <h1>Phonebook</h1>
        <ContactForm onAdd={addContact} />
        <SearchBox value={filter} onFilter={setFilter} />
        <ContactList
          contacts={visibleContacts}
          deleteContact={deleteContacts}
        />
      </div>
    </>
  );
}

export default App;
