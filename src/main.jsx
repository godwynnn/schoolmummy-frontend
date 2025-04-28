import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import LoadingContextProvider from "../contexts/LoadingContext.jsx";
import { ModalContextProvider } from "../contexts/ModalContext.jsx";
import { UserContextProvider } from "../contexts/UserContext.jsx";
import { ConfirmContextProvider } from "../contexts/ConfirmDialogContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContextProvider>
      <ConfirmContextProvider>
        <ModalContextProvider>
          <LoadingContextProvider>
            <App />
          </LoadingContextProvider>
        </ModalContextProvider>
      </ConfirmContextProvider>
    </UserContextProvider>
  </StrictMode>
);
