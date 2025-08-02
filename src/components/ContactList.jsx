import { useState } from "react";
import { useContacts } from "../context/ContactContext";
import ContactForm from "./ContactForm";
import Modal from "./Modal";
import { toast } from "react-toastify";

const ContactList = () => {
  const { contacts, dispatch } = useContacts();
  const [selectedIds, setSelectedIds] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredContacts = contacts.filter(contact =>
    `${contact.firstName} ${contact.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.phone.includes(searchTerm)
  );

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    dispatch({ type: "DELETE_CONTACT", payload: deleteId });
    setSelectedIds(prev => prev.filter(id => id !== deleteId));
    toast.success("Contact deleted successfully");
    setShowDeleteModal(false);
  };

  const confirmDeleteSelected = () => {
    dispatch({ type: "DELETE_SELECTED", payload: selectedIds });
    setSelectedIds([]);
    toast.success("Selected contacts deleted");
  };

  const openAddForm = () => {
    setEditingContact(null);
    setShowForm(true);
  };

  const openEditForm = (contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
  };

  return (
    <div className="contact-list-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search contacts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="action-buttons">
        <button className="add-btn" onClick={openAddForm}>
          Add Contact
        </button>
        <button 
          className="delete-selected-btn" 
          onClick={confirmDeleteSelected}
          disabled={selectedIds.length === 0}
        >
          Delete Selected ({selectedIds.length})
        </button>
      </div>

      {showForm && (
        <Modal onClose={closeForm}>
          <ContactForm
            editingContact={editingContact}
            onClose={closeForm}
          />
        </Modal>
      )}

      {showDeleteModal && (
        <Modal onClose={() => setShowDeleteModal(false)}>
          <div className="confirmation-modal">
            <h3>Delete Contact</h3>
            <p>Are you sure you want to delete this contact?</p>
            <div className="modal-buttons">
              <button 
                className="cancel-btn"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
              <button 
                className="confirm-btn"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </Modal>
      )}

      <div className="contacts-grid">
        {filteredContacts.length === 0 ? (
          <p className="no-contacts">No contacts found</p>
        ) : (
          filteredContacts.map((contact) => (
            <div key={contact.id} className="contact-card">
              <input
                type="checkbox"
                checked={selectedIds.includes(contact.id)}
                onChange={() => toggleSelect(contact.id)}
                className="contact-checkbox"
              />
              <div className="contact-details">
                <h3>{contact.firstName} {contact.lastName}</h3>
                <p>{contact.email}</p>
                <p>{contact.phone}</p>
              </div>
              <div className="contact-actions">
                <button 
                  className="edit-btn"
                  onClick={() => openEditForm(contact)}
                >
                  Edit
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(contact.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ContactList;