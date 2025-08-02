import { useState, useEffect } from "react";
import { useContacts } from "../context/ContactContext";
import Modal from "./Modal";
import { toast } from "react-toastify";

const ContactForm = ({ editingContact, onClose }) => {
  const { dispatch } = useContacts();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    if (editingContact) {
      setForm(editingContact);
    } else {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
      });
    }
  }, [editingContact]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^09\d{9}$/;

    if (!form.firstName.trim() || !form.lastName.trim()) {
      return false;
    }

    if (!emailRegex.test(form.email)) {
      return false;
    }

    if (!phoneRegex.test(form.phone)) {
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fill all fields correctly");
      return;
    }
    setShowConfirmModal(true);
  };

  const confirmUpdate = () => {
    if (editingContact) {
      dispatch({ type: "UPDATE_CONTACT", payload: form });
      toast.success("Contact updated successfully");
    } else {
      dispatch({
        type: "ADD_CONTACT",
        payload: { ...form, id: crypto.randomUUID() },
      });
      toast.success("Contact added successfully");
    }
    onClose();
  };

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone (e.g. 09123456789)"
          value={form.phone}
          onChange={handleChange}
        />
        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {editingContact ? "Update" : "Add"} Contact
          </button>
          <button type="button" onClick={onClose} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>

      {showConfirmModal && (
        <Modal onClose={() => setShowConfirmModal(false)}>
          <div className="confirmation-modal">
            <h3>Confirm</h3>
            <p>Are you sure you want to {editingContact ? "update" : "add"} this contact?</p>
            <div className="modal-buttons">
              <button 
                className="cancel-btn"
                onClick={() => setShowConfirmModal(false)}
              >
                Cancel
              </button>
              <button 
                className="confirm-btn"
                onClick={confirmUpdate}
              >
                Confirm
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default ContactForm;