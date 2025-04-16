import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import LoadingContextProvider from "../contexts/LoadingContext.jsx";
import { ModalContextProvider } from "../contexts/ModalContext.jsx";
import { UserContextProvider } from "../contexts/UserContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
        <UserContextProvider>
    
    <ModalContextProvider>
    <LoadingContextProvider>
      <App />
    </LoadingContextProvider>
    </ModalContextProvider>
    </UserContextProvider>
  </StrictMode>
);
