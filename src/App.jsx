import ContactList from "./components/ContactList";
import { ContactProvider } from "./context/ContactContext";
import "./styles/app.css";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <ContactProvider>
      <div className="container">
        <h1>Contact App</h1>
        <ContactList />
      </div>
      <ToastContainer />
    </ContactProvider>
  );
};

export default App;