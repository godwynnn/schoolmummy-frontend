import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import LoadingContextProvider from "../contexts/LoadingContext.jsx";
import { ModalContextProvider } from "../contexts/ModalContext.jsx";
import { UserContextProvider } from "../contexts/UserContext.jsx";
import { ConfirmContextProvider } from "../contexts/ConfirmDialogContext.jsx";
import { SubjectsContextProvider } from "../contexts/admin/SubjectsContext.jsx";
import { TermsContextProvider } from "../contexts/TermsContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <TermsContextProvider>
    <UserContextProvider>
      <SubjectsContextProvider>
      <ConfirmContextProvider>
        <ModalContextProvider>
          <LoadingContextProvider>
            <App />
          </LoadingContextProvider>
        </ModalContextProvider>
      </ConfirmContextProvider>
      </SubjectsContextProvider>
    </UserContextProvider>
    </TermsContextProvider>
  </StrictMode>
);
