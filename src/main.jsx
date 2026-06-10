import { ToastContainer } from "react-toastify";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import Rutas from "./components/Rutas.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <Provider store={store}>
      <Rutas />
      <ToastContainer />
    </Provider>
  </StrictMode>,
)
