export const contactReducer = (state, action) => {
  switch (action.type) {
    case "SET_CONTACTS":
      return action.payload;
    case "ADD_CONTACT":
      return [...state, action.payload];
    case "UPDATE_CONTACT":
      return state.map((contact) =>
        contact.id === action.payload.id ? action.payload : contact
      );
    case "DELETE_CONTACT":
      return state.filter((c) => c.id !== action.payload);
    case "DELETE_SELECTED":
      return state.filter((c) => !action.payload.includes(c.id));
    default:
      return state;
  }
};