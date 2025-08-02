import { createContext, useContext, useReducer, useEffect } from "react";
import { contactReducer } from "../reducers/contactReducer";
import { getContacts, saveContacts } from "../utils/localStorageService";

const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [contacts, dispatch] = useReducer(contactReducer, []);

  useEffect(() => {
    const localData = getContacts();
    dispatch({ type: "SET_CONTACTS", payload: localData });
  }, []);

  useEffect(() => {
    saveContacts(contacts);
  }, [contacts]);

  return (
    <ContactContext.Provider value={{ contacts, dispatch }}>
      {children}
    </ContactContext.Provider>
  );
};

export const useContacts = () => useContext(ContactContext);
